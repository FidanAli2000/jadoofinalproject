"use client";

import { useTransition } from "react";
import { Loader2 } from "lucide-react";
import { BOOKING_STATUSES, type BookingStatus } from "@/db/schema";

export function StatusSelect({
  id,
  status,
  action,
}: {
  id: string;
  status: BookingStatus;
  action: (fd: FormData) => Promise<void>;
}) {
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex items-center gap-2">
      <label className="sr-only" htmlFor={`status-${id}`}>
        Booking status
      </label>
      <select
        id={`status-${id}`}
        defaultValue={status}
        disabled={pending}
        onChange={(e) => {
          const fd = new FormData();
          fd.set("id", id);
          fd.set("status", e.target.value);
          startTransition(() => action(fd));
        }}
        className="h-9 rounded-[8px] border border-line bg-white px-2 text-[14px] capitalize text-heading outline-none focus:ring-2 focus:ring-coral/30"
      >
        {BOOKING_STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      {pending && <Loader2 className="size-4 animate-spin text-muted" aria-label="Saving" />}
    </div>
  );
}
