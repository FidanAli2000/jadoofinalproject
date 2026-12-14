"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, ne, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { BOOKING_STATUSES, type BookingStatus } from "@/db/schema";
import { randomBytes } from "node:crypto";
import { hashPassword, requireAdmin } from "@/lib/auth";
import { destinationAdminSchema, packageAdminSchema, type FormState } from "@/lib/validation";

function formValues(formData: FormData) {
  const values: Record<string, unknown> = Object.fromEntries(formData);
  for (const key of ["featured", "active"]) values[key] = formData.get(key) === "on";
  return values;
}

function revalidatePublic() {
  revalidatePath("/", "layout");
}

async function slugTaken(table: typeof schema.destinations | typeof schema.packages, slug: string, exceptId?: string) {
  const conds = [eq(table.slug, slug)];
  if (exceptId) conds.push(ne(table.id, exceptId));
  const [row] = await db.select({ id: table.id }).from(table).where(and(...conds));
  return Boolean(row);
}

export async function saveDestinationAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "") || undefined;
  const parsed = destinationAdminSchema.safeParse(formValues(formData));
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors, message: "Check the highlighted fields." };
  if (await slugTaken(schema.destinations, parsed.data.slug, id)) {
    return { errors: { slug: ["This URL slug is already used"] } };
  }

  if (id) {
    await db.update(schema.destinations).set(parsed.data).where(eq(schema.destinations.id, id));
  } else {
    await db.insert(schema.destinations).values(parsed.data);
  }
  revalidatePublic();
  redirect("/admin/destinations?saved=1");
}

export async function deleteDestinationAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)` })
    .from(schema.bookings)
    .innerJoin(schema.packages, eq(schema.bookings.packageId, schema.packages.id))
    .where(eq(schema.packages.destinationId, id));
  if (Number(count) > 0) redirect("/admin/destinations?error=has-bookings");

  await db.delete(schema.destinations).where(eq(schema.destinations.id, id));
  revalidatePublic();
  redirect("/admin/destinations?deleted=1");
}

export async function savePackageAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "") || undefined;
  const parsed = packageAdminSchema.safeParse(formValues(formData));
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors, message: "Check the highlighted fields." };
  if (await slugTaken(schema.packages, parsed.data.slug, id)) {
    return { errors: { slug: ["This URL slug is already used"] } };
  }
  const data = { ...parsed.data, categoryId: parsed.data.categoryId || null };

  if (id) {
    await db.update(schema.packages).set(data).where(eq(schema.packages.id, id));
  } else {
    await db.insert(schema.packages).values(data);
  }
  revalidatePublic();
  redirect("/admin/packages?saved=1");
}

export async function deletePackageAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)` })
    .from(schema.bookings)
    .where(eq(schema.bookings.packageId, id));
  if (Number(count) > 0) redirect("/admin/packages?error=has-bookings");

  await db.delete(schema.packages).where(eq(schema.packages.id, id));
  revalidatePublic();
  redirect("/admin/packages?deleted=1");
}

export async function updateBookingStatusAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as BookingStatus;
  if (!BOOKING_STATUSES.includes(status)) return;
  await db.update(schema.bookings).set({ status }).where(eq(schema.bookings.id, id));
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
  revalidatePath("/bookings");
}

export async function updateUserRoleAction(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const role = formData.get("role") === "admin" ? "admin" : "user";
  if (id === admin.id) redirect("/admin/users?error=self");
  await db.update(schema.users).set({ role }).where(eq(schema.users.id, id));
  if (role === "user") {
    await db.delete(schema.sessions).where(eq(schema.sessions.userId, id));
  }
  revalidatePath("/admin/users");
}

export async function deleteUserAction(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id === admin.id) redirect("/admin/users?error=self");
  await db.delete(schema.users).where(eq(schema.users.id, id));
  revalidatePath("/admin/users");
  revalidatePath("/admin/bookings");
  redirect("/admin/users?deleted=1");
}

export async function resetUserPasswordAction(
  _prev: { password?: string; error?: string },
  formData: FormData,
): Promise<{ password?: string; error?: string }> {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id === admin.id) return { error: "Change your own password from your profile." };
  const temporary = `Jd-${randomBytes(4).toString("hex")}7`;
  const updated = await db
    .update(schema.users)
    .set({ passwordHash: await hashPassword(temporary) })
    .where(eq(schema.users.id, id))
    .returning({ id: schema.users.id });
  if (updated.length === 0) return { error: "User not found." };
  await db.delete(schema.sessions).where(eq(schema.sessions.userId, id));
  return { password: temporary };
}
