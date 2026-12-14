"use client";

import { useActionState, useState, type FormEvent } from "react";
import type { ZodType } from "zod";
import type { FieldErrors, FormState } from "@/lib/validation";

type Action = (state: FormState, formData: FormData) => Promise<FormState>;

export function useValidatedForm(schema: ZodType, action: Action, initial: FormState = {}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, initial);
  const [errors, setErrors] = useState<FieldErrors>(state.errors ?? {});
  const [seenState, setSeenState] = useState(state);

  if (state !== seenState) {
    setSeenState(state);
    setErrors(state.errors ?? {});
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = schema.safeParse(data);
    if (result.success) {
      setErrors({});
      return;
    }
    e.preventDefault();
    const fieldErrors = (result.error.flatten() as { fieldErrors: FieldErrors }).fieldErrors;
    setErrors(fieldErrors);
    const first = Object.keys(fieldErrors)[0];
    if (first) e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  function onChange(e: FormEvent<HTMLFormElement>) {
    const target = e.target;
    const name = target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement ? target.name : "";
    if (name && errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  const error = (name: string) => errors[name]?.[0];
  const hasFieldErrors = Object.values(errors).some((v) => v?.length);

  return { state, formAction, pending, error, hasFieldErrors, onSubmit, onChange };
}
