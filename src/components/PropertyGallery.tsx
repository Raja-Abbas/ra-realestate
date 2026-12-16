"use client";

import { useEffect, useState } from "react";

type Img = { src: string; alt: string };

export default function PropertyGallery({ images }: { images: Img[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? 0 : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? 0 : (i - 1 + images.length) % images.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, images.length]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpen(i)}
            className="group overflow-hidden rounded-2xl border border-line bg-cream-100 text-left"
            aria-label={`Open image: ${img.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.02]" loading="lazy" />
            <div className="border-t border-line bg-white px-3 py-2 text-[11px] font-semibold text-ink-500">Click to enlarge</div>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4" role="dialog" aria-modal="true" aria-label="Image preview">
          <button type="button" className="absolute inset-0 cursor-default" aria-label="Close preview" onClick={() => setOpen(null)} />
          <div className="relative z-10 w-full max-w-6xl">
            <div className="mb-3 flex items-center justify-between gap-3 text-white">
              <p className="text-xs text-white/80">{open + 1} / {images.length}</p>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setOpen((i) => (i === null ? 0 : (i - 1 + images.length) % images.length))} className="rounded-lg bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20" aria-label="Previous image">←</button>
                <button type="button" onClick={() => setOpen((i) => (i === null ? 0 : (i + 1) % images.length))} className="rounded-lg bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20" aria-label="Next image">→</button>
                <button type="button" onClick={() => setOpen(null)} className="rounded-lg bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20" aria-label="Close">Close ✕</button>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[open].src} alt={images[open].alt} className="max-h-[78vh] w-full rounded-xl object-contain bg-black/20" />
            <p className="mt-3 text-center text-xs text-white/80">{images[open].alt}</p>
          </div>
        </div>
      )}
    </>
  );
}
