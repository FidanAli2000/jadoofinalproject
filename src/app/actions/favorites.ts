"use server";

import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getCurrentUser } from "@/lib/auth";

export type FavoriteResult = { ok: boolean; favorited?: boolean; requiresLogin?: boolean };

export async function toggleFavoriteAction(destinationId: string): Promise<FavoriteResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, requiresLogin: true };

  const [dest] = await db
    .select({ id: schema.destinations.id })
    .from(schema.destinations)
    .where(eq(schema.destinations.id, destinationId));
  if (!dest) return { ok: false };

  const where = and(eq(schema.favorites.userId, user.id), eq(schema.favorites.destinationId, destinationId));
  const [existing] = await db.select().from(schema.favorites).where(where);

  if (existing) {
    await db.delete(schema.favorites).where(where);
  } else {
    await db.insert(schema.favorites).values({ userId: user.id, destinationId }).onConflictDoNothing();
  }
  revalidatePath("/favorites");
  return { ok: true, favorited: !existing };
}
