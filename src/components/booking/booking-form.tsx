"use client";

import { useState } from "react";
import { createBookingAction } from "@/app/actions/bookings";
import { Field, FormMessage, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { useValidatedForm } from "@/components/ui/use-validated-form";
import { bookingSchema } from "@/lib/validation";
import { formatDate, money } from "@/lib/format";
import type { Departure } from "@/lib/data";

type Props = {
  packageId: string;
  price: number;
  departures: Departure[];
  defaultName: string;
  defaultPhone: string;
  preselectedDate?: string;
};

export function BookingForm({ packageId, price, departures, defaultName, defaultPhone, preselectedDate }: Props) {
  const available = departures.filter((d) => d.seatsLeft > 0);
  const firstDate = available.find((d) => d.date === preselectedDate)?.date ?? available[0]?.date ?? "";
  const { state, formAction, pending, error, hasFieldErrors, onSubmit, onChange } = useValidatedForm(
    bookingSchema,
    createBookingAction,
    { values: { departureDate: firstDate, travelers: "1", contactName: defaultName, contactPhone: defaultPhone, notes: "" } },
  );
  const v = state.values ?? {};
  const [date, setDate] = useState(v.departureDate ?? firstDate);
  const [travelers, setTravelers] = useState(Number(v.travelers ?? 1));
  const selected = available.find((d) => d.date === date);
  const maxTravelers = Math.min(10, selected?.seatsLeft ?? 10);

  if (available.length === 0) {
    return (
      <p className="mt-4 rounded-[10px] bg-coral/10 px-4 py-3 text-[15px] font-medium text-coral">
        All departures are sold out.
      </p>
    );
  }

  return (
    <form action={formAction} onSubmit={onSubmit} onChange={onChange} noValidate className="mt-5 space-y-4">
      <input type="hidden" name="packageId" value={packageId} />
      {!hasFieldErrors && <FormMessage message={state.message} />}

      <Field label="Departure date" name="departureDate" error={error("departureDate")}>
        <Select
          name="departureDate"
          defaultValue={v.departureDate ?? firstDate}
          onChange={(e) => setDate(e.target.value)}
          invalid={!!error("departureDate")}
        >
          {available.map((d) => (
            <option key={d.date} value={d.date}>
              {formatDate(d.date, { dateStyle: "full" })} · {d.seatsLeft} seats left
            </option>
          ))}
        </Select>
      </Field>

      <Field
        label="Travellers"
        name="travelers"
        error={error("travelers")}
        hint={selected ? `Up to ${maxTravelers} on this date` : undefined}
      >
        <Input
          name="travelers"
          type="number"
          min={1}
          max={maxTravelers}
          inputMode="numeric"
          defaultValue={v.travelers ?? "1"}
          onChange={(e) => setTravelers(Number(e.target.value) || 0)}
          invalid={!!error("travelers")}
        />
      </Field>

      <Field label="Lead traveller" name="contactName" error={error("contactName")}>
        <Input name="contactName" autoComplete="name" defaultValue={v.contactName} invalid={!!error("contactName")} />
      </Field>

      <Field label="Phone number" name="contactPhone" error={error("contactPhone")}>
        <Input
          name="contactPhone"
          type="tel"
          autoComplete="tel"
          placeholder="+994 50 123 45 67"
          defaultValue={v.contactPhone}
          invalid={!!error("contactPhone")}
        />
      </Field>

      <Field label="Notes (optional)" name="notes" error={error("notes")}>
        <Textarea
          name="notes"
          placeholder="Dietary needs, room preferences…"
          defaultValue={v.notes}
          invalid={!!error("notes")}
        />
      </Field>

      <div className="flex items-center justify-between rounded-[14px] bg-peach/60 px-4 py-3">
        <span className="text-[14px] font-medium text-body">
          {money(price)} × {Math.max(0, travelers)}
        </span>
        <span className="text-[20px] font-semibold text-heading" aria-live="polite">
          {money(price * Math.max(0, Math.min(travelers, 10)))}
        </span>
      </div>

      <SubmitButton pending={pending} pendingLabel="Reserving…" className="w-full">
        Reserve seats
      </SubmitButton>
    </form>
  );
}
