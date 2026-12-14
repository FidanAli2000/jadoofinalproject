"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container-design flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-[18px] font-bold text-coral uppercase">Something went wrong</p>
      <h1 className="mt-2 font-volkhov text-[40px] font-bold text-heading">We hit some turbulence</h1>
      <p className="mt-3 max-w-md text-[16px] text-body">Please try again. If the problem continues, come back in a few minutes.</p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="flex h-12 items-center rounded-[10px] bg-yellow px-6 font-google-sans text-[17px] font-medium text-white hover:bg-[#e09a00]"
        >
          Try again
        </button>
        <Link href="/" className="flex h-12 items-center rounded-[10px] border border-ink px-6 font-google-sans text-[17px] font-medium text-ink">
          Home
        </Link>
      </div>
    </main>
  );
}
