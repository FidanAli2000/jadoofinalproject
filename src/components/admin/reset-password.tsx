"use client";

import { useActionState } from "react";
import { KeyRound, Loader2 } from "lucide-react";
import { resetUserPasswordAction } from "@/app/actions/admin";

export function ResetPasswordButton({ id, name }: { id: string; name: string }) {
  const [state, action, pending] = useActionState(resetUserPasswordAction, {});

  if (state.password) {
    return (
      <p className="rounded-[8px] bg-teal/10 px-2.5 py-1.5 text-[12px] text-teal" role="status">
        Temporary password: <code className="font-mono font-semibold select-all">{state.password}</code>
      </p>
    );
  }

  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        aria-label={`Set a temporary password for ${name}`}
        title="Set a temporary password"
        className="grid size-9 place-items-center rounded-[8px] text-muted transition-colors hover:bg-surface hover:text-heading disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <KeyRound className="size-4" aria-hidden />}
      </button>
      {state.error && <p className="text-[12px] text-coral">{state.error}</p>}
    </form>
  );
}
