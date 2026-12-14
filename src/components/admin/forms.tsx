"use client";

import Link from "next/link";
import { startTransition, useActionState, type FormEvent } from "react";
import { saveDestinationAction, savePackageAction } from "@/app/actions/admin";
import { Field, FormMessage, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import type { Category, Destination, TravelPackage } from "@/db/schema";
import type { FormState } from "@/lib/validation";

const err = (s: FormState, k: string) => s.errors?.[k]?.[0];

function submitWith(action: (fd: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
}

function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-[15px] font-medium text-heading">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-5 accent-[#df6951]" />
      {label}
    </label>
  );
}

export function DestinationForm({ destination, images }: { destination?: Destination; images: string[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveDestinationAction, {});
  const d = destination;

  return (
    <form onSubmit={submitWith(action)} noValidate className="grid gap-5 lg:grid-cols-2">
      {d && <input type="hidden" name="id" value={d.id} />}
      <div className="lg:col-span-2">
        <FormMessage message={state.message} />
      </div>
      <Field label="Name" name="name" error={err(state, "name")}>
        <Input name="name" defaultValue={d?.name} required invalid={!!err(state, "name")} />
      </Field>
      <Field label="URL slug" name="slug" error={err(state, "slug")} hint="Used in the page address, e.g. rome-italy">
        <Input name="slug" defaultValue={d?.slug} required invalid={!!err(state, "slug")} />
      </Field>
      <Field label="Country" name="country" error={err(state, "country")}>
        <Input name="country" defaultValue={d?.country} required invalid={!!err(state, "country")} />
      </Field>
      <Field label="Best season" name="bestSeason" error={err(state, "bestSeason")}>
        <Input name="bestSeason" defaultValue={d?.bestSeason} required invalid={!!err(state, "bestSeason")} />
      </Field>
      <Field label="Image" name="image" error={err(state, "image")} hint="Add new files to /public/images, then pick them here.">
        <Select name="image" defaultValue={d?.image} invalid={!!err(state, "image")}>
          {images.map((src) => (
            <option key={src} value={src}>
              {src}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid grid-cols-2 gap-5">
        <Field label="Rating (0–5)" name="rating" error={err(state, "rating")}>
          <Input name="rating" type="number" step="0.1" min={0} max={5} defaultValue={d?.rating ?? 4.5} />
        </Field>
        <Field label="Sort order" name="sortOrder" error={err(state, "sortOrder")}>
          <Input name="sortOrder" type="number" min={0} defaultValue={d?.sortOrder ?? 10} />
        </Field>
      </div>
      <div className="lg:col-span-2">
        <Field label="Summary" name="summary" error={err(state, "summary")}>
          <Textarea name="summary" defaultValue={d?.summary} className="min-h-[80px]" invalid={!!err(state, "summary")} />
        </Field>
      </div>
      <div className="lg:col-span-2">
        <Field label="Description" name="description" error={err(state, "description")}>
          <Textarea name="description" defaultValue={d?.description} className="min-h-[160px]" invalid={!!err(state, "description")} />
        </Field>
      </div>
      <Checkbox name="featured" label="Show in “Top Destinations” on the home page (first 3 by sort order)" defaultChecked={d?.featured} />
      <div className="flex gap-3 lg:col-span-2">
        <SubmitButton pending={pending} pendingLabel="Saving…">
          {d ? "Save changes" : "Create destination"}
        </SubmitButton>
        <Link href="/admin/destinations" className="flex h-12 items-center rounded-[10px] px-5 font-semibold text-body hover:bg-white">
          Cancel
        </Link>
      </div>
    </form>
  );
}

export function PackageForm({
  pkg,
  destinations,
  categories,
}: {
  pkg?: TravelPackage;
  destinations: Pick<Destination, "id" | "name">[];
  categories: Category[];
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(savePackageAction, {});
  const p = pkg;

  return (
    <form onSubmit={submitWith(action)} noValidate className="grid gap-5 lg:grid-cols-2">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="lg:col-span-2">
        <FormMessage message={state.message} />
      </div>
      <Field label="Title" name="title" error={err(state, "title")}>
        <Input name="title" defaultValue={p?.title} required invalid={!!err(state, "title")} />
      </Field>
      <Field label="URL slug" name="slug" error={err(state, "slug")}>
        <Input name="slug" defaultValue={p?.slug} required invalid={!!err(state, "slug")} />
      </Field>
      <Field label="Destination" name="destinationId" error={err(state, "destinationId")}>
        <Select name="destinationId" defaultValue={p?.destinationId} invalid={!!err(state, "destinationId")}>
          {destinations.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Trip type" name="categoryId" error={err(state, "categoryId")}>
        <Select name="categoryId" defaultValue={p?.categoryId ?? ""}>
          <option value="">None</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid grid-cols-3 gap-4 lg:col-span-2">
        <Field label="Days" name="durationDays" error={err(state, "durationDays")}>
          <Input name="durationDays" type="number" min={1} defaultValue={p?.durationDays ?? 7} />
        </Field>
        <Field label="Price per traveller (USD)" name="price" error={err(state, "price")}>
          <Input name="price" type="number" min={1} defaultValue={p?.price} invalid={!!err(state, "price")} />
        </Field>
        <Field label="Seats per departure" name="seatsPerDeparture" error={err(state, "seatsPerDeparture")}>
          <Input name="seatsPerDeparture" type="number" min={1} defaultValue={p?.seatsPerDeparture ?? 20} />
        </Field>
      </div>
      <div className="lg:col-span-2">
        <Field
          label="Departure dates"
          name="departures"
          error={err(state, "departures")}
          hint="YYYY-MM-DD, separated by commas or new lines"
        >
          <Textarea
            name="departures"
            defaultValue={p?.departures.split(",").join("\n")}
            className="min-h-[110px] font-mono text-[14px]"
            invalid={!!err(state, "departures")}
          />
        </Field>
      </div>
      <div className="lg:col-span-2">
        <Field label="Description" name="description" error={err(state, "description")}>
          <Textarea name="description" defaultValue={p?.description} invalid={!!err(state, "description")} />
        </Field>
      </div>
      <div className="lg:col-span-2">
        <Field label="What's included" name="includes" error={err(state, "includes")} hint="Separate items with a semicolon ;">
          <Textarea name="includes" defaultValue={p?.includes} className="min-h-[80px]" invalid={!!err(state, "includes")} />
        </Field>
      </div>
      <Checkbox name="active" label="Bookable (visible on the site)" defaultChecked={p?.active ?? true} />
      <div className="flex gap-3 lg:col-span-2">
        <SubmitButton pending={pending} pendingLabel="Saving…">
          {p ? "Save changes" : "Create package"}
        </SubmitButton>
        <Link href="/admin/packages" className="flex h-12 items-center rounded-[10px] px-5 font-semibold text-body hover:bg-white">
          Cancel
        </Link>
      </div>
    </form>
  );
}
