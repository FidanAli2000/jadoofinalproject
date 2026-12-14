"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/format";

const control =
  "w-full rounded-[10px] border border-line bg-white px-4 text-[15px] text-heading outline-none transition-shadow placeholder:text-muted/80 focus:border-coral/60 focus:ring-4 focus:ring-coral/10 aria-invalid:border-coral aria-invalid:ring-4 aria-invalid:ring-coral/10 disabled:bg-surface";

type FieldProps = { label: string; name: string; error?: string; hint?: ReactNode; className?: string };

export function Field({ label, name, error, hint, className, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={name} className="text-[14px] font-semibold text-heading">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} role="alert" className="text-[13px] font-medium text-coral">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[13px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }>(
  function Input({ className, invalid, ...props }, ref) {
    return (
      <input
        ref={ref}
        id={props.id ?? props.name}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${props.name}-error` : undefined}
        className={cn(control, "h-12", className)}
        {...props}
      />
    );
  },
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }>(
  function Select({ className, invalid, children, ...props }, ref) {
    return (
      <select
        ref={ref}
        id={props.id ?? props.name}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${props.name}-error` : undefined}
        className={cn(control, "h-12 appearance-none bg-[url(/images/chevron-down.svg)] bg-[length:10px_6px] bg-[right_1rem_center] bg-no-repeat pr-10", className)}
        {...props}
      >
        {children}
      </select>
    );
  },
);

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }>(
  function Textarea({ className, invalid, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        id={props.id ?? props.name}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${props.name}-error` : undefined}
        className={cn(control, "min-h-[110px] py-3", className)}
        {...props}
      />
    );
  },
);

export function SubmitButton({
  pending,
  children,
  pendingLabel,
  className,
  variant = "primary",
}: {
  pending?: boolean;
  children: ReactNode;
  pendingLabel?: string;
  className?: string;
  variant?: "primary" | "coral" | "outline";
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-6 font-google-sans text-[17px] font-medium transition-all disabled:cursor-wait disabled:opacity-70",
        variant === "primary" &&
          "bg-yellow text-white shadow-[0_20px_35px_0_#f1a50126] hover:-translate-y-0.5 hover:bg-[#e09a00]",
        variant === "coral" && "bg-gradient-to-b from-[#ff946d] to-[#ff7d68] text-white hover:-translate-y-0.5",
        variant === "outline" && "border border-ink text-ink hover:bg-ink hover:text-white",
        className,
      )}
    >
      {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {pending ? (pendingLabel ?? children) : children}
    </button>
  );
}

export function FormMessage({ message, ok }: { message?: string; ok?: boolean }) {
  if (!message) return null;
  return (
    <p
      role={ok ? "status" : "alert"}
      className={cn(
        "rounded-[10px] px-4 py-3 text-[14px] font-medium",
        ok ? "bg-emerald-50 text-emerald-700" : "bg-coral/10 text-coral",
      )}
    >
      {message}
    </p>
  );
}
