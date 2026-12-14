import type { MetadataRoute } from "next";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { INFO_PAGES } from "@/lib/info-pages";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [destinations, packages] = await Promise.all([
    db.select({ slug: schema.destinations.slug }).from(schema.destinations),
    db.select({ slug: schema.packages.slug }).from(schema.packages).where(eq(schema.packages.active, true)),
  ]);
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/destinations`, changeFrequency: "daily", priority: 0.9 },
    ...destinations.map((d) => ({ url: `${base}/destinations/${d.slug}`, priority: 0.8 })),
    ...packages.map((p) => ({ url: `${base}/packages/${p.slug}`, priority: 0.7 })),
    ...Object.keys(INFO_PAGES).map((slug) => ({ url: `${base}/info/${slug}`, priority: 0.3 })),
  ];
}
