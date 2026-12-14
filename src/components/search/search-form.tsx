"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarDays, Loader2, MapPin, Search, Tag, Users } from "lucide-react";
import { cn } from "@/lib/format";

const schema = z.object({
  q: z.string().trim().max(80, "Keep it under 80 characters"),
  category: z.string(),
  date: z
    .string()
    .refine((v) => !v || v >= new Date().toISOString().slice(0, 10), "Choose today or a later date"),
  travelers: z.coerce
    .number({ message: "Enter a number" })
    .int("Whole numbers only")
    .min(1, "At least 1 traveller")
    .max(10, "Up to 10 travellers"),
});

type Values = z.input<typeof schema>;
type Output = z.output<typeof schema>;

type Props = {
  defaults: { q?: string; category?: string; date?: string; travelers?: number };
  categories: { slug: string; name: string }[];
  destinations: { slug: string; name: string }[];
};

export function SearchForm({ defaults, categories, destinations }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values, unknown, Output>({
    resolver: zodResolver(schema),
    defaultValues: {
      q: defaults.q ?? "",
      category: defaults.category ?? "",
      date: defaults.date ?? "",
      travelers: defaults.travelers ?? 1,
    },
  });

  const onSubmit = (v: Output) => {
    const params = new URLSearchParams();
    if (v.q) params.set("q", v.q);
    if (v.category) params.set("category", v.category);
    if (v.date) params.set("date", v.date);
    if (v.travelers > 1) params.set("travelers", String(v.travelers));
    startTransition(() => router.push(`/destinations${params.size ? `?${params}` : ""}`, { scroll: false }));
  };

  const today = new Date().toISOString().slice(0, 10);
  const cell = "flex min-w-0 flex-1 flex-col gap-1 px-5 py-3";
  const label = "flex items-center gap-1.5 text-[13px] font-semibold text-muted";
  const input = "w-full bg-transparent text-[16px] font-medium text-heading outline-none placeholder:text-muted/70";

  return (
    <form
      action="/destinations"
      method="get"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      role="search"
      aria-label="Search trips"
      className="rounded-[20px] bg-white p-2 shadow-card-strong ring-1 ring-black/[0.03]"
    >
      <div className="flex flex-col divide-y divide-line lg:flex-row lg:items-stretch lg:divide-x lg:divide-y-0">
        <div className={cell}>
          <label htmlFor="q" className={label}>
            <MapPin className="size-4 text-coral" aria-hidden /> Destination
          </label>
          <input
            id="q"
            list="destination-options"
            placeholder="Where to? e.g. Rome"
            autoComplete="off"
            className={input}
            aria-invalid={!!errors.q}
            {...register("q")}
          />
          <datalist id="destination-options">
            {destinations.map((d) => (
              <option key={d.slug} value={d.name} />
            ))}
          </datalist>
          {errors.q && <p className="text-[12px] text-coral">{errors.q.message}</p>}
        </div>
        <div className={cell}>
          <label htmlFor="category" className={label}>
            <Tag className="size-4 text-coral" aria-hidden /> Trip type
          </label>
          <select id="category" className={cn(input, "cursor-pointer")} {...register("category")}>
            <option value="">All trip types</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className={cell}>
          <label htmlFor="date" className={label}>
            <CalendarDays className="size-4 text-coral" aria-hidden /> Departing from
          </label>
          <input id="date" type="date" min={today} className={input} aria-invalid={!!errors.date} {...register("date")} />
          {errors.date && <p className="text-[12px] text-coral">{errors.date.message}</p>}
        </div>
        <div className={cn(cell, "lg:max-w-[170px]")}>
          <label htmlFor="travelers" className={label}>
            <Users className="size-4 text-coral" aria-hidden /> Travellers
          </label>
          <input
            id="travelers"
            type="number"
            min={1}
            max={10}
            inputMode="numeric"
            className={input}
            aria-invalid={!!errors.travelers}
            {...register("travelers")}
          />
          {errors.travelers && <p className="text-[12px] text-coral">{errors.travelers.message}</p>}
        </div>
        <div className="flex items-center p-2">
          <button
            type="submit"
            disabled={pending}
            className="flex h-[56px] w-full items-center justify-center gap-2 rounded-[14px] bg-yellow px-7 font-google-sans text-[17px] font-medium text-white shadow-[0_20px_35px_0_#f1a50126] transition-all hover:-translate-y-0.5 hover:bg-[#e09a00] disabled:opacity-70 lg:w-auto"
          >
            {pending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Search className="size-5" aria-hidden />}
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
