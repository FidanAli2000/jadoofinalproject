import { sql, relations } from "drizzle-orm";
import {
  sqliteTable,
  text,
  integer,
  real,
  primaryKey,
  index,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

const id = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());

const createdAt = () =>
  integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`);

export const users = sqliteTable(
  "users",
  {
    id: id(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),
    role: text("role", { enum: ["user", "admin"] }).notNull().default("user"),
    phone: text("phone"),
    avatar: text("avatar"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("users_email_idx").on(t.email)],
);

export const sessions = sqliteTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
    createdAt: createdAt(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const categories = sqliteTable(
  "categories",
  {
    id: id(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    description: text("description").notNull(),
  },
  (t) => [uniqueIndex("categories_slug_idx").on(t.slug)],
);

export const destinations = sqliteTable(
  "destinations",
  {
    id: id(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    country: text("country").notNull(),
    summary: text("summary").notNull(),
    description: text("description").notNull(),
    image: text("image").notNull(),
    bestSeason: text("best_season").notNull(),
    rating: real("rating").notNull().default(4.5),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("destinations_slug_idx").on(t.slug)],
);

export const packages = sqliteTable(
  "packages",
  {
    id: id(),
    slug: text("slug").notNull(),
    destinationId: text("destination_id")
      .notNull()
      .references(() => destinations.id, { onDelete: "cascade" }),
    categoryId: text("category_id").references(() => categories.id, {
      onDelete: "set null",
    }),
    title: text("title").notNull(),
    description: text("description").notNull(),
    durationDays: integer("duration_days").notNull(),
    price: integer("price").notNull(),
    seatsPerDeparture: integer("seats_per_departure").notNull(),
    departures: text("departures").notNull(),
    includes: text("includes").notNull(),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    createdAt: createdAt(),
  },
  (t) => [
    uniqueIndex("packages_slug_idx").on(t.slug),
    index("packages_destination_idx").on(t.destinationId),
  ],
);

export const BOOKING_STATUSES = ["pending", "confirmed", "cancelled", "completed"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const bookings = sqliteTable(
  "bookings",
  {
    id: id(),
    reference: text("reference").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    packageId: text("package_id")
      .notNull()
      .references(() => packages.id, { onDelete: "restrict" }),
    departureDate: text("departure_date").notNull(),
    travelers: integer("travelers").notNull(),
    unitPrice: integer("unit_price").notNull(),
    totalPrice: integer("total_price").notNull(),
    contactName: text("contact_name").notNull(),
    contactPhone: text("contact_phone").notNull(),
    notes: text("notes"),
    status: text("status", { enum: BOOKING_STATUSES }).notNull().default("pending"),
    createdAt: createdAt(),
  },
  (t) => [
    uniqueIndex("bookings_reference_idx").on(t.reference),
    index("bookings_user_idx").on(t.userId),
    index("bookings_package_date_idx").on(t.packageId, t.departureDate),
  ],
);

export const favorites = sqliteTable(
  "favorites",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    destinationId: text("destination_id")
      .notNull()
      .references(() => destinations.id, { onDelete: "cascade" }),
    createdAt: createdAt(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.destinationId] })],
);

export const reviews = sqliteTable("reviews", {
  id: id(),
  authorName: text("author_name").notNull(),
  authorTitle: text("author_title").notNull(),
  avatar: text("avatar"),
  content: text("content").notNull(),
  rating: integer("rating").notNull().default(5),
  destinationId: text("destination_id").references(() => destinations.id, {
    onDelete: "set null",
  }),
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  createdAt: createdAt(),
});

export const loginAttempts = sqliteTable(
  "login_attempts",
  {
    key: text("key").primaryKey(),
    count: integer("count").notNull().default(0),
    resetAt: integer("reset_at", { mode: "timestamp" }).notNull(),
  },
);

export const subscribers = sqliteTable(
  "subscribers",
  {
    id: id(),
    email: text("email").notNull(),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("subscribers_email_idx").on(t.email)],
);

export const destinationsRelations = relations(destinations, ({ many }) => ({
  packages: many(packages),
  reviews: many(reviews),
}));

export const packagesRelations = relations(packages, ({ one, many }) => ({
  destination: one(destinations, {
    fields: [packages.destinationId],
    references: [destinations.id],
  }),
  category: one(categories, {
    fields: [packages.categoryId],
    references: [categories.id],
  }),
  bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, { fields: [bookings.userId], references: [users.id] }),
  package: one(packages, { fields: [bookings.packageId], references: [packages.id] }),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  destination: one(destinations, {
    fields: [reviews.destinationId],
    references: [destinations.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type Destination = typeof destinations.$inferSelect;
export type TravelPackage = typeof packages.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type Review = typeof reviews.$inferSelect;
