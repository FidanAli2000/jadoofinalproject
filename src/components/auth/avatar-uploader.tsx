"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Camera, Loader2, Trash2 } from "lucide-react";
import { updateAvatarAction } from "@/app/actions/auth";
import { UserAvatar } from "@/components/ui/avatar";

const SIZE = 256;

async function toSquareJpeg(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("This file couldn't be read as an image"));
      el.src = url;
    });
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Your browser couldn't process the image");
    ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, SIZE, SIZE);
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function AvatarUploader({ name, avatar }: { name: string; avatar: string | null }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(avatar);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function save(dataUrl: string | null) {
    const previous = preview;
    setPreview(dataUrl);
    startTransition(async () => {
      const res = await updateAvatarAction(dataUrl);
      if (!res.ok) setPreview(previous);
      setMessage({ text: res.message ?? "", ok: !!res.ok });
      router.refresh();
    });
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage({ text: "Choose an image file (JPG, PNG or WebP)", ok: false });
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setMessage({ text: "Choose an image smaller than 15 MB", ok: false });
      return;
    }
    try {
      save(await toSquareJpeg(file));
    } catch (err) {
      setMessage({ text: (err as Error).message, ok: false });
    }
  }

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative">
        <UserAvatar name={name} src={preview} size={112} className="shadow-card-strong ring-4" />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={pending}
          aria-label="Upload profile photo"
          className="absolute right-0 bottom-0 grid size-10 place-items-center rounded-full bg-coral text-white shadow-lg ring-4 ring-white transition-transform hover:scale-105 disabled:opacity-70"
        >
          {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Camera className="size-4" aria-hidden />}
        </button>
      </div>
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={onFile} tabIndex={-1} />
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={pending}
          className="rounded-[10px] bg-peach px-4 py-2 text-[14px] font-semibold text-coral transition-colors hover:bg-coral hover:text-white"
        >
          {preview ? "Change photo" : "Add photo"}
        </button>
        {preview && (
          <button
            type="button"
            onClick={() => save(null)}
            disabled={pending}
            aria-label="Remove profile photo"
            className="grid size-9 place-items-center rounded-[10px] text-muted transition-colors hover:bg-coral/10 hover:text-coral"
          >
            <Trash2 className="size-4" aria-hidden />
          </button>
        )}
      </div>
      {message && (
        <p role="status" className={`mt-2 text-[13px] font-medium ${message.ok ? "text-teal" : "text-coral"}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
