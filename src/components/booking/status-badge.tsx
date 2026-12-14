import type { BookingStatus } from "@/db/schema";
import { cn } from "@/lib/format";

const styles: Record<BookingStatus, string> = {
  pending: "bg-yellow/15 text-[#a66f00]",
  confirmed: "bg-teal/10 text-teal",
  cancelled: "bg-coral/10 text-coral",
  completed: "bg-lavender/15 text-[#5a48b8]",
};

const labels: Record<BookingStatus, string> = {
  pending: "Pending confirmation",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  completed: "Completed",
};

export function StatusBadge({ status, className }: { status: BookingStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold", styles[status], className)}>
      {labels[status]}
    </span>
  );
}
