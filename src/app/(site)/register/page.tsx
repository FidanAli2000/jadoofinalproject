import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/auth-forms";
import { getCurrentUser, safeRedirectPath } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign up", robots: { index: false } };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const sp = await searchParams;
  const next = safeRedirectPath(sp.next, "");
  if (await getCurrentUser()) redirect(next || "/");

  return (
    <AuthShell title="Create your account" subtitle="Save favorite destinations and book trips in a few clicks.">
      <RegisterForm next={next || undefined} />
    </AuthShell>
  );
}
