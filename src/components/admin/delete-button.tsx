"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

export function DeleteButton({ id, action, label }: { id: string; action: (fd: FormData) => Promise<void>; label: string }) {
  const [armed, setArmed] = useState(false);
  if (!armed) {
    return (
      <button
        type="button"
        onClick={() => setArmed(true)}
        aria-label={`Delete ${label}`}
        className="grid size-9 place-items-center rounded-[8px] text-muted transition-colors hover:bg-coral/10 hover:text-coral"
      >
        <Trash2 className="size-4" aria-hidden />
      </button>
    );
  }
  return (
    <form action={action} className="flex items-center gap-1">
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="rounded-[8px] bg-coral px-3 py-1.5 text-[13px] font-semibold text-white">
        Delete
      </button>
      <button
        type="button"
        onClick={() => setArmed(false)}
        className="rounded-[8px] px-2 py-1.5 text-[13px] font-semibold text-body hover:bg-surface"
      >
        Keep
      </button>
    </form>
  );
}
