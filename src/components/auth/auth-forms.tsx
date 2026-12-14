"use client";

import Link from "next/link";
import { loginAction, registerAction } from "@/app/actions/auth";
import { Field, FormMessage, Input, SubmitButton } from "@/components/ui/form";
import { PasswordInput } from "@/components/ui/password-input";
import { useValidatedForm } from "@/components/ui/use-validated-form";
import { loginSchema, registerSchema } from "@/lib/validation";

export function LoginForm({ next }: { next?: string }) {
  const { state, formAction, pending, error, hasFieldErrors, onSubmit, onChange } = useValidatedForm(
    loginSchema,
    loginAction,
  );

  return (
    <form action={formAction} onSubmit={onSubmit} onChange={onChange} noValidate className="space-y-5">
      {next && <input type="hidden" name="next" value={next} />}
      {!hasFieldErrors && <FormMessage message={state.message} />}
      <Field label="Email" name="email" error={error("email")}>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={state.values?.email}
          invalid={!!error("email")}
        />
      </Field>
      <Field label="Password" name="password" error={error("password")}>
        <PasswordInput name="password" autoComplete="current-password" invalid={!!error("password")} />
      </Field>
      <SubmitButton pending={pending} pendingLabel="Logging in…" className="w-full">
        Login
      </SubmitButton>
      <p className="text-center text-[13px] text-muted">
        Forgot your password? Contact Jadoo support and we&apos;ll send you a temporary one.
      </p>
      <p className="text-center text-[15px] text-body">
        New to Jadoo?{" "}
        <Link
          href={`/register${next ? `?next=${encodeURIComponent(next)}` : ""}`}
          className="font-semibold text-coral hover:underline"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm({ next }: { next?: string }) {
  const { state, formAction, pending, error, hasFieldErrors, onSubmit, onChange } = useValidatedForm(
    registerSchema,
    registerAction,
  );

  return (
    <form action={formAction} onSubmit={onSubmit} onChange={onChange} noValidate className="space-y-5">
      {next && <input type="hidden" name="next" value={next} />}
      {!hasFieldErrors && <FormMessage message={state.message} />}
      <Field label="Full name" name="name" error={error("name")}>
        <Input
          name="name"
          autoComplete="name"
          placeholder="Alex Morgan"
          defaultValue={state.values?.name}
          invalid={!!error("name")}
        />
      </Field>
      <Field label="Email" name="email" error={error("email")}>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={state.values?.email}
          invalid={!!error("email")}
        />
      </Field>
      <Field
        label="Password"
        name="password"
        error={error("password")}
        hint="At least 8 characters, including a letter and a number."
      >
        <PasswordInput name="password" autoComplete="new-password" invalid={!!error("password")} />
      </Field>
      <Field label="Confirm password" name="confirmPassword" error={error("confirmPassword")}>
        <PasswordInput name="confirmPassword" autoComplete="new-password" invalid={!!error("confirmPassword")} />
      </Field>
      <SubmitButton pending={pending} pendingLabel="Creating account…" className="w-full">
        Sign up
      </SubmitButton>
      <p className="text-center text-[15px] text-body">
        Already have an account?{" "}
        <Link
          href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`}
          className="font-semibold text-coral hover:underline"
        >
          Login
        </Link>
      </p>
    </form>
  );
}
