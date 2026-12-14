"use client";

import { useOptimistic, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toggleFavoriteAction } from "@/app/actions/favorites";
import { cn } from "@/lib/format";

type Props = {
  destinationId: string;
  destinationName: string;
  initial: boolean;
  className?: string;
  variant?: "overlay" | "plain";
  revealOnHover?: boolean;
};

export function FavoriteButton({ destinationId, destinationName, initial, className, variant = "overlay", revealOnHover }: Props) {
  const [favorited, setOptimistic] = useOptimistic(initial);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();

  function onClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    startTransition(async () => {
      setOptimistic(!favorited);
      const res = await toggleFavoriteAction(destinationId);
      if (res.requiresLogin) {
        router.push(`/login?next=${encodeURIComponent(pathname)}`);
        return;
      }
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={favorited}
      aria-label={favorited ? `Remove ${destinationName} from favorites` : `Add ${destinationName} to favorites`}
      disabled={pending}
      className={cn(
        "grid place-items-center transition-all disabled:cursor-wait",
        variant === "overlay" &&
          "size-10 rounded-full bg-white/90 shadow-md backdrop-blur hover:scale-110 focus-visible:scale-110",
        revealOnHover &&
          !favorited &&
          "opacity-0 group-hover/card:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-5 transition-colors",
          favorited ? "fill-coral text-coral" : variant === "overlay" ? "text-heading" : "text-lavender",
        )}
        aria-hidden
      />
    </button>
  );
}
