import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/auth-forms";
import { getCurrentUser, safeRedirectPath } from "@/lib/auth";

export const metadata: Metadata = { title: "Login", robots: { index: false } };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const sp = await searchParams;
  const next = safeRedirectPath(sp.next, "");
  if (await getCurrentUser()) redirect(next || "/");

  return (
    <AuthShell title="Welcome back" subtitle="Log in to manage your bookings and favorite destinations.">
      <LoginForm next={next || undefined} />
    </AuthShell>
  );
}
