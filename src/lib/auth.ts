import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt, lt } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db, schema } from "@/db";

const SESSION_COOKIE = "jadoo_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30;
const BCRYPT_ROUNDS = 12;
const MAX_LOGIN_ATTEMPTS = 8;
const LOGIN_WINDOW_MS = 1000 * 60 * 15;

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  phone: string | null;
  avatar: string | null;
};

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function hashPassword(password: string) {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

async function isHttpsRequest() {
  const h = await headers();
  const proto = h.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (proto) return proto === "https";
  return h.get("origin")?.startsWith("https://") ?? false;
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(schema.sessions).values({ id: hashToken(token), userId, expiresAt });
  await db.delete(schema.sessions).where(lt(schema.sessions.expiresAt, new Date()));

  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: await isHttpsRequest(),
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await db.delete(schema.sessions).where(eq(schema.sessions.id, hashToken(token)));
  }
  jar.delete(SESSION_COOKIE);
}

export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const [row] = await db
    .select({
      id: schema.users.id,
      name: schema.users.name,
      email: schema.users.email,
      role: schema.users.role,
      phone: schema.users.phone,
      avatar: schema.users.avatar,
    })
    .from(schema.sessions)
    .innerJoin(schema.users, eq(schema.sessions.userId, schema.users.id))
    .where(and(eq(schema.sessions.id, hashToken(token)), gt(schema.sessions.expiresAt, new Date())))
    .limit(1);

  return row ?? null;
});

export async function requireUser(redirectTo?: string): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    const next = redirectTo ? `?next=${encodeURIComponent(redirectTo)}` : "";
    redirect(`/login${next}`);
  }
  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireUser("/admin");
  if (user.role !== "admin") redirect("/");
  return user;
}

export function safeRedirectPath(value: unknown, fallback = "/") {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}

async function attemptKey(email: string) {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  return createHash("sha256").update(`${email}|${ip}`).digest("hex");
}

export async function loginBlockedFor(email: string) {
  const [row] = await db
    .select()
    .from(schema.loginAttempts)
    .where(eq(schema.loginAttempts.key, await attemptKey(email)));
  if (!row || row.resetAt < new Date()) return 0;
  if (row.count < MAX_LOGIN_ATTEMPTS) return 0;
  return Math.ceil((row.resetAt.getTime() - Date.now()) / 60_000);
}

export async function recordFailedLogin(email: string) {
  const key = await attemptKey(email);
  const [row] = await db.select().from(schema.loginAttempts).where(eq(schema.loginAttempts.key, key));
  if (!row || row.resetAt < new Date()) {
    const resetAt = new Date(Date.now() + LOGIN_WINDOW_MS);
    await db
      .insert(schema.loginAttempts)
      .values({ key, count: 1, resetAt })
      .onConflictDoUpdate({ target: schema.loginAttempts.key, set: { count: 1, resetAt } });
  } else {
    await db.update(schema.loginAttempts).set({ count: row.count + 1 }).where(eq(schema.loginAttempts.key, key));
  }
}

export async function clearFailedLogins(email: string) {
  await db.delete(schema.loginAttempts).where(eq(schema.loginAttempts.key, await attemptKey(email)));
}
