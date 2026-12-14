import { cn } from "@/lib/format";

export function Plane({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none flex items-center justify-center", className)}>
      <div className="flex-none [transform:rotate(-43.89deg)_scaleY(0.93)_skewX(-22.04deg)]">
        <img src="/images/plane.svg" alt="" className="block h-[69.561px] w-[128.042px] max-w-none" />
      </div>
    </div>
  );
}
