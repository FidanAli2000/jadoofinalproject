"use server";

import { db, schema } from "@/db";
import { subscribeSchema, type FormState } from "@/lib/validation";

export async function subscribeAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = subscribeSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  await db.insert(schema.subscribers).values({ email: parsed.data.email }).onConflictDoNothing();
  return { ok: true, message: "You're subscribed. Watch your inbox for our next offers." };
}
