import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";

export async function listDestinationImages() {
  const dir = path.join(process.cwd(), "public", "images");
  const files = await readdir(dir).catch(() => [] as string[]);
  const exclude = /^(logo|mic|avatar|insta|rome-thumb)/;
  return files
    .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f) && !exclude.test(f))
    .sort()
    .map((f) => `/images/${f}`);
}
