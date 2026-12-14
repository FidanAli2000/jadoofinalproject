"use client";

import { startTransition, useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { subscribeAction } from "@/app/actions/subscribe";
import type { FormState } from "@/lib/validation";

export function SubscribeForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(subscribeAction, {});
  const error = state.errors?.email?.[0];

  if (state.ok) {
    return (
      <p
        role="status"
        className="animate-fade-up mx-auto flex h-[68px] max-w-[625px] items-center justify-center gap-3 rounded-[10px] bg-white px-6 text-[16px] font-medium text-body"
      >
        <CheckCircle2 className="size-5 shrink-0 text-coral" aria-hidden />
        {state.message}
      </p>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }} className="mx-auto flex max-w-[625px] flex-col gap-4 sm:flex-row sm:gap-[24px] xl:ml-[387px]">
      <div className="relative flex-1 sm:w-[421px] sm:flex-none">
        <label htmlFor="subscribe-email" className="sr-only">
          Email address
        </label>
        <img
          src="/images/mail.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute top-[25px] left-[31px] h-[18px] w-[21px]"
        />
        <input
          id="subscribe-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="Your email"
          aria-invalid={!!error}
          aria-describedby={error ? "subscribe-error" : undefined}
          className="h-[68px] w-full rounded-[10px] bg-white pr-5 pl-[66px] font-montserrat text-[14px] text-input outline-none placeholder:text-input focus:ring-2 focus:ring-coral/40 aria-invalid:ring-2 aria-invalid:ring-coral"
        />
        {error && (
          <p id="subscribe-error" className="absolute top-full left-2 mt-1.5 text-[13px] font-medium text-coral">
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="h-[68px] rounded-[10px] bg-gradient-to-b from-[#ff946d] to-[#ff7d68] font-open-sans text-[17px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-10px_#ff7d68] disabled:opacity-70 sm:w-[180px]"
      >
        {pending ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}
