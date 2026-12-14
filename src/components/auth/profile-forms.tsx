"use client";

import { changePasswordAction, updateProfileAction } from "@/app/actions/auth";
import { Field, FormMessage, Input, SubmitButton } from "@/components/ui/form";
import { PasswordInput } from "@/components/ui/password-input";
import { useValidatedForm } from "@/components/ui/use-validated-form";
import { changePasswordSchema, profileSchema } from "@/lib/validation";

export function ProfileForm({ name, phone, email }: { name: string; phone: string; email: string }) {
  const { state, formAction, pending, error, onSubmit, onChange } = useValidatedForm(profileSchema, updateProfileAction, {
    values: { name, phone },
  });

  return (
    <form action={formAction} onSubmit={onSubmit} onChange={onChange} noValidate className="mt-6 space-y-5">
      <FormMessage message={state.message} ok={state.ok} />
      <Field label="Email" name="email-readonly" hint="Your sign-in email can't be changed.">
        <Input name="email-readonly" value={email} disabled readOnly />
      </Field>
      <Field label="Full name" name="name" error={error("name")}>
        <Input name="name" autoComplete="name" defaultValue={state.values?.name} invalid={!!error("name")} />
      </Field>
      <Field label="Phone" name="phone" error={error("phone")} hint="Used to contact you about bookings.">
        <Input
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+994 50 123 45 67"
          defaultValue={state.values?.phone}
          invalid={!!error("phone")}
        />
      </Field>
      <SubmitButton pending={pending} pendingLabel="Saving…">
        Save changes
      </SubmitButton>
    </form>
  );
}

export function ChangePasswordForm() {
  const { state, formAction, pending, error, hasFieldErrors, onSubmit, onChange } = useValidatedForm(
    changePasswordSchema,
    changePasswordAction,
  );

  return (
    <form action={formAction} onSubmit={onSubmit} onChange={onChange} noValidate className="mt-6 space-y-5">
      {!hasFieldErrors && <FormMessage message={state.message} ok={state.ok} />}
      <Field label="Current password" name="currentPassword" error={error("currentPassword")}>
        <PasswordInput name="currentPassword" autoComplete="current-password" invalid={!!error("currentPassword")} />
      </Field>
      <Field
        label="New password"
        name="newPassword"
        error={error("newPassword")}
        hint="At least 8 characters, including a letter and a number."
      >
        <PasswordInput name="newPassword" autoComplete="new-password" invalid={!!error("newPassword")} />
      </Field>
      <Field label="Confirm new password" name="confirmPassword" error={error("confirmPassword")}>
        <PasswordInput name="confirmPassword" autoComplete="new-password" invalid={!!error("confirmPassword")} />
      </Field>
      <SubmitButton pending={pending} pendingLabel="Updating…" variant="outline">
        Update password
      </SubmitButton>
    </form>
  );
}
