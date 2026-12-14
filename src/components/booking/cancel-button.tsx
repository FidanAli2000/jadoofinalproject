"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { cancelBookingAction } from "@/app/actions/bookings";

export function CancelBookingButton({ bookingId }: { bookingId: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="h-12 w-full rounded-[10px] text-[15px] font-semibold text-coral transition-colors hover:bg-coral/10"
      >
        Cancel booking
      </button>
    );
  }

  return (
    <div className="animate-fade-up rounded-[14px] bg-coral/10 p-4" role="alertdialog" aria-label="Confirm cancellation">
      <p className="text-[14px] font-medium text-heading">Cancel this booking? Your seats will be released.</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const fd = new FormData();
              fd.set("bookingId", bookingId);
              await cancelBookingAction(fd);
              setConfirming(false);
            })
          }
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-[10px] bg-coral text-[14px] font-semibold text-white disabled:opacity-70"
        >
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden />} Yes, cancel
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="h-10 flex-1 rounded-[10px] bg-white text-[14px] font-semibold text-heading"
        >
          Keep booking
        </button>
      </div>
    </div>
  );
}
