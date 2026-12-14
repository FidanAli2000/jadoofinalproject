"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq, inArray, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/auth";
import { bookingSchema, type FormState } from "@/lib/validation";
import { bookingReference, todayIso } from "@/lib/format";

export async function createBookingAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const raw = Object.fromEntries(
    ["packageId", "departureDate", "travelers", "contactName", "contactPhone", "notes"].map((k) => {
      const v = formData.get(k);
      return [k, typeof v === "string" ? v : ""];
    }),
  );
  const values = raw as Record<string, string>;
  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors, values };
  }
  const data = parsed.data;

  const [pkg] = await db
    .select()
    .from(schema.packages)
    .where(and(eq(schema.packages.id, data.packageId), eq(schema.packages.active, true)));
  if (!pkg) return { message: "This package is no longer available.", values };

  if (!pkg.departures.split(",").includes(data.departureDate) || data.departureDate <= todayIso()) {
    return { errors: { departureDate: ["Choose one of the available departure dates"] }, values };
  }

  const result = await db.transaction(async (tx) => {
    const [{ taken }] = await tx
      .select({ taken: sql<number>`coalesce(sum(${schema.bookings.travelers}), 0)` })
      .from(schema.bookings)
      .where(
        and(
          eq(schema.bookings.packageId, pkg.id),
          eq(schema.bookings.departureDate, data.departureDate),
          inArray(schema.bookings.status, ["pending", "confirmed"]),
        ),
      );
    const seatsLeft = pkg.seatsPerDeparture - Number(taken);
    if (seatsLeft < data.travelers) {
      return { error: seatsLeft <= 0 ? "This departure is sold out." : `Only ${seatsLeft} seats left on this date.` };
    }
    const [booking] = await tx
      .insert(schema.bookings)
      .values({
        reference: bookingReference(),
        userId: user.id,
        packageId: pkg.id,
        departureDate: data.departureDate,
        travelers: data.travelers,
        unitPrice: pkg.price,
        totalPrice: pkg.price * data.travelers,
        contactName: data.contactName,
        contactPhone: data.contactPhone,
        notes: data.notes || null,
        status: "pending",
      })
      .returning({ id: schema.bookings.id });
    return { id: booking.id };
  });

  if ("error" in result) return { errors: { travelers: [result.error!] }, values };

  revalidatePath("/bookings");
  redirect(`/bookings/${result.id}?created=1`);
}

export async function cancelBookingAction(formData: FormData) {
  const user = await requireUser("/bookings");
  const id = String(formData.get("bookingId") ?? "");

  const [booking] = await db
    .select()
    .from(schema.bookings)
    .where(and(eq(schema.bookings.id, id), eq(schema.bookings.userId, user.id)));
  if (!booking) redirect("/bookings");

  if (booking.status === "pending" || booking.status === "confirmed") {
    await db.update(schema.bookings).set({ status: "cancelled" }).where(eq(schema.bookings.id, booking.id));
  }
  revalidatePath("/bookings");
  revalidatePath(`/bookings/${booking.id}`);
}
