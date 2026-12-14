import { mkdirSync } from "node:fs";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import * as schema from "../src/db/schema";
import {
  categoriesSeed,
  destinationsSeed,
  packagesSeed,
  reviewsSeed,
} from "../src/db/seed-data";

try {
  process.loadEnvFile?.(".env");
} catch {}

async function main() {
  const url = process.env.DATABASE_URL ?? "file:./data/jadoo.db";
  if (url.startsWith("file:")) mkdirSync("data", { recursive: true });

  const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
  const db = drizzle(client, { schema });

  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("✓ Migrations applied");

  const reset = process.argv.includes("--reset");
  if (reset) {
    await db.delete(schema.bookings);
    await db.delete(schema.favorites);
    await db.delete(schema.reviews);
    await db.delete(schema.packages);
    await db.delete(schema.destinations);
    await db.delete(schema.categories);
    console.log("✓ Sample data cleared");
  }

  const existing = await db.select().from(schema.destinations).limit(1);
  if (existing.length === 0) {
    const cats = await db.insert(schema.categories).values([...categoriesSeed]).returning();
    const dests = await db
      .insert(schema.destinations)
      .values(destinationsSeed.map((d) => ({ ...d })))
      .returning();
    const catBySlug = new Map(cats.map((c) => [c.slug, c.id]));
    const destBySlug = new Map(dests.map((d) => [d.slug, d.id]));

    await db.insert(schema.packages).values(
      packagesSeed.map(({ destination, category, ...p }) => ({
        ...p,
        destinationId: destBySlug.get(destination)!,
        categoryId: catBySlug.get(category) ?? null,
      })),
    );
    await db.insert(schema.reviews).values(
      reviewsSeed.map(({ destination, ...r }) => ({
        ...r,
        destinationId: destBySlug.get(destination) ?? null,
      })),
    );
    console.log("✓ Sample destinations, packages and reviews created");
  } else {
    console.log("• Sample data already present (use --reset to recreate)");
  }

  const adminEmail = (process.env.ADMIN_EMAIL ?? "admin@jadoo.co").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const [admin] = await db.select().from(schema.users).where(eq(schema.users.email, adminEmail));
  if (!admin) {
    if (!adminPassword || adminPassword.length < 8) {
      console.warn("! ADMIN_PASSWORD is not set (min 8 chars) — skipping admin account creation.");
    } else {
      await db.insert(schema.users).values({
        name: "Jadoo Admin",
        email: adminEmail,
        passwordHash: await bcrypt.hash(adminPassword, 12),
        role: "admin",
      });
      console.log(`✓ Admin account created: ${adminEmail}`);
    }
  } else if (admin.role !== "admin") {
    await db.update(schema.users).set({ role: "admin" }).where(eq(schema.users.id, admin.id));
    console.log(`✓ ${adminEmail} promoted to admin`);
  }

  client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
