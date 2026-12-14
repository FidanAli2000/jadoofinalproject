"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Check } from "lucide-react";
import { useDismiss } from "./use-dismiss";

export function LanguageMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  return (
    <div ref={ref} className="relative ml-8 xl:ml-[42px]">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Language: English"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-[6.5px] font-google-sans text-[17px] leading-[22px] font-medium text-ink transition-colors hover:text-coral"
      >
        EN
        <Image
          src="/images/chevron-down.svg"
          alt=""
          width={10}
          height={6}
          className={`h-[5.56px] w-[9.7px] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="animate-dropdown absolute top-full right-0 mt-3 w-44 rounded-[10px] bg-white p-1.5 shadow-card-strong ring-1 ring-black/5"
        >
          <li
            role="option"
            aria-selected="true"
            className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-heading"
          >
            English
            <Check className="size-4 text-coral" aria-hidden />
          </li>
          <li className="px-3 pt-1 pb-2 text-xs text-muted">More languages coming soon</li>
        </ul>
      )}
    </div>
  );
}
