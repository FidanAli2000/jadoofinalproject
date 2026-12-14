"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import {
  clearFailedLogins,
  createSession,
  destroySession,
  hashPassword,
  loginBlockedFor,
  recordFailedLogin,
  requireUser,
  safeRedirectPath,
  verifyPassword,
} from "@/lib/auth";
import {
  avatarSchema,
  changePasswordSchema,
  loginSchema,
  profileSchema,
  registerSchema,
  type FormState,
} from "@/lib/validation";

const DUMMY_HASH = "$2b$12$TXZqMuaXSyI/muN2zz2xIex2qh3zvq5WVSRJ0W6wZfHGKFHBr4XJO";

function text(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v : "";
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = { name: text(formData, "name"), email: text(formData, "email") };
  const parsed = registerSchema.safeParse({
    ...values,
    password: text(formData, "password"),
    confirmPassword: text(formData, "confirmPassword"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors, values };
  }
  const { name, email, password } = parsed.data;

  const [existing] = await db.select({ id: schema.users.id }).from(schema.users).where(eq(schema.users.email, email));
  if (existing) {
    return {
      errors: { email: ["An account with this email already exists. Try logging in instead."] },
      values,
    };
  }

  const [user] = await db
    .insert(schema.users)
    .values({ name, email, passwordHash: await hashPassword(password) })
    .returning({ id: schema.users.id });

  await createSession(user.id);
  redirect(safeRedirectPath(formData.get("next"), "/profile?welcome=1"));
}

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = { email: text(formData, "email") };
  const parsed = loginSchema.safeParse({ email: values.email, password: text(formData, "password") });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors, values };
  }
  const { email, password } = parsed.data;

  const waitMinutes = await loginBlockedFor(email);
  if (waitMinutes > 0) {
    return {
      message: `Too many unsuccessful attempts. Try again in ${waitMinutes} minute${waitMinutes === 1 ? "" : "s"}.`,
      values,
    };
  }

  const [user] = await db.select().from(schema.users).where(eq(schema.users.email, email));
  const valid = await verifyPassword(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !valid) {
    await recordFailedLogin(email);
    return { message: "Email or password is incorrect.", values };
  }

  await clearFailedLogins(email);
  await createSession(user.id);
  const fallback = user.role === "admin" ? "/admin" : "/profile";
  redirect(safeRedirectPath(formData.get("next"), fallback));
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

export async function updateProfileAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("/profile");
  const values = { name: text(formData, "name"), phone: text(formData, "phone") };
  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors, values };

  await db
    .update(schema.users)
    .set({ name: parsed.data.name, phone: parsed.data.phone || null })
    .where(eq(schema.users.id, user.id));

  revalidatePath("/", "layout");
  return { ok: true, message: "Profile updated", values };
}

export async function updateAvatarAction(dataUrl: string | null): Promise<FormState> {
  const user = await requireUser("/profile");
  if (dataUrl !== null) {
    const parsed = avatarSchema.safeParse(dataUrl);
    if (!parsed.success) return { message: parsed.error.issues[0]?.message ?? "Invalid image" };
  }
  await db.update(schema.users).set({ avatar: dataUrl }).where(eq(schema.users.id, user.id));
  revalidatePath("/", "layout");
  return { ok: true, message: dataUrl ? "Profile photo updated" : "Profile photo removed" };
}

export async function changePasswordAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("/profile");
  const parsed = changePasswordSchema.safeParse({
    currentPassword: text(formData, "currentPassword"),
    newPassword: text(formData, "newPassword"),
    confirmPassword: text(formData, "confirmPassword"),
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const [row] = await db.select().from(schema.users).where(eq(schema.users.id, user.id));
  if (!row || !(await verifyPassword(parsed.data.currentPassword, row.passwordHash))) {
    return { errors: { currentPassword: ["Current password is incorrect"] } };
  }

  await db
    .update(schema.users)
    .set({ passwordHash: await hashPassword(parsed.data.newPassword) })
    .where(eq(schema.users.id, user.id));

  await db.delete(schema.sessions).where(eq(schema.sessions.userId, user.id));
  await createSession(user.id);
  return { ok: true, message: "Password changed. Other devices have been signed out." };
}
