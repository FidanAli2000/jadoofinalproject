"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/format";

export type Testimonial = {
  id: string;
  authorName: string;
  authorTitle: string;
  avatar: string | null;
  content: string;
};

function Avatar({ t }: { t: Testimonial }) {
  if (t.avatar) {
    return <Image src={t.avatar} alt="" width={68} height={68} className="size-[68px] rounded-full" />;
  }
  const initials = t.authorName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  return (
    <span className="grid size-[68px] place-items-center rounded-full bg-peach font-volkhov text-[22px] font-bold text-coral">
      {initials}
    </span>
  );
}

export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const count = items.length;
  if (count === 0) return null;

  const current = items[index];
  const next = items[(index + 1) % count];
  const go = (i: number) => setIndex(((i % count) + count) % count);

  return (
    <>
      <div className="flex gap-[26px] xl:absolute xl:top-[256px] xl:left-[186px]" role="tablist" aria-label="Testimonials">
        {items.slice(0, 3).map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show review by ${t.authorName}`}
            onClick={() => go(i)}
            className={cn(
              "size-[12px] rounded-full transition-colors",
              i === index ? "bg-input" : "bg-line hover:bg-muted/50",
            )}
          />
        ))}
      </div>

      <div className="mt-8 sm:hidden">
        <figure key={current.id} className="animate-fade-up relative rounded-[10px] bg-white p-6 pt-10 shadow-card ring-1 ring-black/[0.03]">
          <div className="absolute -top-6 left-6">
            <Avatar t={current} />
          </div>
          <blockquote className="mt-4 text-[15px] leading-[28px] font-medium text-body">{current.content}</blockquote>
          <figcaption className="mt-4">
            <span className="block text-[17px] font-semibold text-body">{current.authorName}</span>
            <span className="block text-[13px] font-medium text-body">{current.authorTitle}</span>
          </figcaption>
        </figure>
        <div className="mt-5 flex justify-end gap-3">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous review" className="grid size-10 place-items-center rounded-full ring-1 ring-line">
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden className="-rotate-90">
              <path d="M1 8.4L8 1.4L15 8.4" strokeWidth="2" strokeLinecap="round" stroke="#3E2E4D" />
            </svg>
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next review" className="grid size-10 place-items-center rounded-full ring-1 ring-line">
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden className="rotate-90">
              <path d="M1 8.4L8 1.4L15 8.4" strokeWidth="2" strokeLinecap="round" stroke="#3E2E4D" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative mx-auto mt-10 hidden h-[356px] w-[669px] max-w-none shrink-0 sm:block sm:max-[720px]:[zoom:0.85] xl:absolute xl:top-0 xl:left-[682px] xl:mx-0 xl:mt-0">
        <div
          aria-hidden
          className="absolute top-[124px] left-[87px] h-[232px] w-[502px] rounded-[10px] border-2 border-border-soft bg-white"
        >
          <p className="absolute top-[16px] left-[34px] w-[402px] font-open-sans text-[16px] leading-[32px] text-quote">
            {next.content}
          </p>
          <p className="absolute top-[156px] left-[34px] text-[18px] font-semibold text-body">{next.authorName}</p>
          <p className="absolute top-[189px] left-[34px] text-[14px] font-medium text-body">{next.authorTitle}</p>
        </div>

        <figure key={current.id} className="animate-fade-up absolute top-0 left-0 h-[279px] w-[541px]" aria-live="polite">
          <div className="absolute top-[34px] left-[37px] h-[245px] w-[504px] rounded-[10px] bg-white shadow-card" />
          <div className="absolute top-0 left-0">
            <Avatar t={current} />
          </div>
          <blockquote className="absolute top-[62px] left-[71px] w-[402px] text-[16px] leading-[32px] font-medium text-body">
            {current.content}
          </blockquote>
          <figcaption className="absolute top-[192px] left-[71px]">
            <span className="block text-[18px] leading-[27px] font-semibold text-body">{current.authorName}</span>
            <span className="mt-[5px] block text-[14px] leading-[21px] font-medium text-body">{current.authorTitle}</span>
          </figcaption>
        </figure>

        <div className="absolute top-[139px] left-[654px] flex h-[74.33px] w-[16px] flex-col justify-between">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous review"
            className="group -m-2 p-2"
          >
            <svg width="16" height="9.5" viewBox="0 0 16 9.5" fill="none" aria-hidden>
              <path
                d="M1 8.41421L8 1.41421L15 8.41421"
                strokeWidth="2"
                strokeLinecap="round"
                className="stroke-[#BCB7C2] transition-colors group-hover:stroke-[#3E2E4D]"
              />
            </svg>
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next review" className="group -m-2 p-2">
            <svg width="16" height="9.5" viewBox="0 65 16 9.5" fill="none" aria-hidden>
              <path
                d="M1 65.9142L8 72.9142L15 65.9142"
                strokeWidth="2"
                strokeLinecap="round"
                className="stroke-[#3E2E4D] transition-colors group-hover:stroke-coral"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
