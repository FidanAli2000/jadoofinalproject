import { cn } from "@/lib/format";

type Cell = { x: number; y: number; color?: "coral" | "violet" };

export function PlusGrid({ cells, className }: { cells: Cell[]; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute h-[166px] w-[153px] select-none", className)}>
      {cells.map((c) => (
        <span
          key={`${c.x}-${c.y}`}
          style={{ left: c.x, top: c.y }}
          className={cn(
            "absolute font-open-sans text-[22px] leading-[26px] font-normal",
            c.color === "coral" ? "text-coral-light" : c.color === "violet" ? "text-violet" : "text-line",
          )}
        >
          +
        </span>
      ))}
    </div>
  );
}

const col = (x: number, rows: number[]) => rows.map((r) => ({ x, y: r * 35 }));

export const SERVICES_PLUS: Cell[] = [
  ...col(0, [0, 1, 2]),
  ...col(35, [0, 1, 2, 3]),
  ...col(70, [0, 1, 2, 3, 4]),
  ...col(105, [0, 1, 2, 3, 4]),
  ...col(140, [0, 1, 2, 3, 4]),
].map((c) => ({
  ...c,
  color: c.x === 0 && c.y === 0 ? "coral" : c.x === 70 && c.y === 70 ? "violet" : undefined,
}));

export const SUBSCRIBE_PLUS: Cell[] = [
  { x: 0, y: 140 },
  { x: 35, y: 105 },
  ...col(70, [0, 1, 2, 3, 4]),
  ...col(105, [0, 1, 2, 3, 4]),
  ...col(140, [0, 1, 2, 3, 4]),
].map((c) => ({
  ...c,
  color: c.x === 140 && c.y === 0 ? "coral" : c.x === 70 && c.y === 70 ? "violet" : undefined,
}));
