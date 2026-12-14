export function compactPrice(usd: number) {
  if (usd < 1000) return `$${usd}`;
  const k = usd / 1000;
  const str = k.toFixed(2).replace(/\.?0+$/, "");
  return `$${str}k`;
}

export function money(usd: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(usd);
}

export function formatDate(iso: string | Date, opts: Intl.DateTimeFormatOptions = { dateStyle: "medium" }) {
  const d = typeof iso === "string" ? new Date(`${iso}T00:00:00Z`) : iso;
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts }).format(d);
}

export function dateRange(iso: string, durationDays: number) {
  const start = new Date(`${iso}T00:00:00Z`);
  const end = new Date(start.getTime() + (durationDays - 1) * 86_400_000);
  const month = (d: Date) => new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" }).format(d);
  if (start.getUTCMonth() === end.getUTCMonth()) {
    return `${start.getUTCDate()}-${end.getUTCDate()} ${month(start)}`;
  }
  return `${start.getUTCDate()} ${month(start).slice(0, 3)} – ${end.getUTCDate()} ${month(end).slice(0, 3)}`;
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function bookingReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return "JD-" + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
