import "server-only";
import { and, asc, desc, eq, inArray, like, or, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { todayIso } from "@/lib/format";

const { destinations, packages, categories, bookings, favorites, reviews } = schema;

const ACTIVE_BOOKING = ["pending", "confirmed"] as const;

export type Departure = { date: string; seatsLeft: number };

export type PackageWithAvailability = typeof packages.$inferSelect & {
  destination: typeof destinations.$inferSelect;
  category: typeof categories.$inferSelect | null;
  upcoming: Departure[];
};

async function seatsTaken(packageIds: string[]) {
  if (packageIds.length === 0) return new Map<string, number>();
  const rows = await db
    .select({
      packageId: bookings.packageId,
      date: bookings.departureDate,
      taken: sql<number>`sum(${bookings.travelers})`,
    })
    .from(bookings)
    .where(and(inArray(bookings.packageId, packageIds), inArray(bookings.status, [...ACTIVE_BOOKING])))
    .groupBy(bookings.packageId, bookings.departureDate);
  return new Map(rows.map((r) => [`${r.packageId}:${r.date}`, Number(r.taken) || 0]));
}

function withAvailability<T extends typeof packages.$inferSelect>(pkg: T, taken: Map<string, number>) {
  const today = todayIso();
  const upcoming = pkg.departures
    .split(",")
    .filter((d) => d > today)
    .map((date) => ({ date, seatsLeft: Math.max(0, pkg.seatsPerDeparture - (taken.get(`${pkg.id}:${date}`) ?? 0)) }));
  return { ...pkg, upcoming };
}

export async function getCategories() {
  return db.select().from(categories).orderBy(asc(categories.name));
}

export async function getFeaturedDestinations() {
  const rows = await db.query.destinations.findMany({
    where: eq(destinations.featured, true),
    orderBy: [asc(destinations.sortOrder)],
    limit: 3,
    with: {
      packages: {
        where: eq(packages.active, true),
        orderBy: [desc(packages.durationDays)],
        limit: 1,
      },
    },
  });
  return rows.map(({ packages: pk, ...d }) => ({ ...d, flagship: pk[0] ?? null }));
}

export async function getDestinationList() {
  return db.select().from(destinations).orderBy(asc(destinations.sortOrder), asc(destinations.name));
}

export type SearchFilters = {
  q?: string;
  destination?: string;
  category?: string;
  date?: string;
  travelers?: number;
};

export async function searchPackages(filters: SearchFilters): Promise<PackageWithAvailability[]> {
  const conds = [eq(packages.active, true)];
  if (filters.q) {
    const term = `%${filters.q.replace(/[%_]/g, "")}%`;
    conds.push(
      or(
        like(destinations.name, term),
        like(destinations.country, term),
        like(packages.title, term),
        like(packages.description, term),
      )!,
    );
  }
  if (filters.destination) conds.push(eq(destinations.slug, filters.destination));
  if (filters.category) conds.push(eq(categories.slug, filters.category));

  const rows = await db
    .select({ pkg: packages, destination: destinations, category: categories })
    .from(packages)
    .innerJoin(destinations, eq(packages.destinationId, destinations.id))
    .leftJoin(categories, eq(packages.categoryId, categories.id))
    .where(and(...conds))
    .orderBy(asc(destinations.sortOrder), asc(packages.price));

  const taken = await seatsTaken(rows.map((r) => r.pkg.id));
  const travelers = filters.travelers ?? 1;

  return rows
    .map((r) => ({ ...withAvailability(r.pkg, taken), destination: r.destination, category: r.category }))
    .map((p) => {
      if (!filters.date) return p;
      const from = filters.date;
      const to = new Date(new Date(`${from}T00:00:00Z`).getTime() + 30 * 86_400_000).toISOString().slice(0, 10);
      return { ...p, upcoming: p.upcoming.filter((d) => d.date >= from && d.date <= to) };
    })
    .filter((p) => p.upcoming.some((d) => d.seatsLeft >= travelers));
}

export async function getDestinationBySlug(slug: string) {
  const dest = await db.query.destinations.findFirst({
    where: eq(destinations.slug, slug),
    with: {
      packages: { where: eq(packages.active, true), orderBy: [asc(packages.price)] },
      reviews: { where: eq(reviews.published, true), orderBy: [desc(reviews.createdAt)] },
    },
  });
  if (!dest) return null;
  const taken = await seatsTaken(dest.packages.map((p) => p.id));
  return { ...dest, packages: dest.packages.map((p) => withAvailability(p, taken)) };
}

export async function getRelatedDestinations(excludeId: string, limit = 3) {
  const rows = await db.query.destinations.findMany({
    where: sql`${destinations.id} != ${excludeId}`,
    orderBy: [desc(destinations.rating), asc(destinations.sortOrder)],
    limit,
    with: { packages: { where: eq(packages.active, true), orderBy: [asc(packages.price)], limit: 1 } },
  });
  return rows.map(({ packages: pk, ...d }) => ({ ...d, fromPrice: pk[0]?.price ?? null }));
}

export async function getPackageBySlug(slug: string): Promise<PackageWithAvailability | null> {
  const pkg = await db.query.packages.findFirst({
    where: eq(packages.slug, slug),
    with: { destination: true, category: true },
  });
  if (!pkg) return null;
  const taken = await seatsTaken([pkg.id]);
  return { ...withAvailability(pkg, taken), destination: pkg.destination, category: pkg.category };
}

export async function getSeatsLeft(packageId: string, date: string) {
  const [pkg] = await db.select().from(packages).where(eq(packages.id, packageId));
  if (!pkg) return null;
  const taken = await seatsTaken([packageId]);
  return { pkg, seatsLeft: Math.max(0, pkg.seatsPerDeparture - (taken.get(`${packageId}:${date}`) ?? 0)) };
}

export async function getUserBookings(userId: string) {
  return db.query.bookings.findMany({
    where: eq(bookings.userId, userId),
    orderBy: [desc(bookings.createdAt)],
    with: { package: { with: { destination: true } } },
  });
}

export async function getUserBooking(userId: string, bookingId: string) {
  return db.query.bookings.findFirst({
    where: and(eq(bookings.id, bookingId), eq(bookings.userId, userId)),
    with: { package: { with: { destination: true, category: true } } },
  });
}

export async function getNextTrip(userId: string) {
  return db.query.bookings.findFirst({
    where: and(eq(bookings.userId, userId), inArray(bookings.status, [...ACTIVE_BOOKING])),
    orderBy: [asc(bookings.departureDate)],
    with: { package: { with: { destination: true } } },
  });
}

export async function getFavoriteIds(userId: string) {
  const rows = await db
    .select({ id: favorites.destinationId })
    .from(favorites)
    .where(eq(favorites.userId, userId));
  return new Set(rows.map((r) => r.id));
}

export async function getFavoriteDestinations(userId: string) {
  return db
    .select({ destination: destinations })
    .from(favorites)
    .innerJoin(destinations, eq(favorites.destinationId, destinations.id))
    .where(eq(favorites.userId, userId))
    .orderBy(desc(favorites.createdAt))
    .then((rows) => rows.map((r) => r.destination));
}

export async function getTestimonials() {
  return db
    .select()
    .from(reviews)
    .where(eq(reviews.published, true))
    .orderBy(asc(reviews.createdAt))
    .limit(6);
}

export async function getDestinationIdBySlug(slug: string) {
  const [row] = await db.select({ id: destinations.id }).from(destinations).where(eq(destinations.slug, slug));
  return row?.id ?? null;
}
