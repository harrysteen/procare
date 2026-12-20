"use client";

import { useEffect, useState } from "react";
import { GALLERY } from "@/lib/site";

/** Justified gallery (row height 350 / 150 / 250px like the original) with a click-to-open lightbox. */
export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % GALLERY.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="gallery-grid">
        {GALLERY.map((img, i) => (
          <a
            key={img.src}
            href={img.src}
            className="gallery-item"
            style={{ ["--ratio" as string]: img.w / img.h }}
            onClick={(e) => {
              e.preventDefault();
              setOpen(i);
            }}
          >
            <img src={img.src} alt={img.alt} width={img.w} height={img.h} />
            <span className="gallery-overlay" />
          </a>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button className="lightbox-close" aria-label="Close" onClick={() => setOpen(null)}>
            ×
          </button>
          <button
            className="lightbox-nav lightbox-prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + GALLERY.length) % GALLERY.length);
            }}
          >
            ‹
          </button>
          <img src={GALLERY[open].src} alt={GALLERY[open].alt} onClick={(e) => e.stopPropagation()} />
          <button
            className="lightbox-nav lightbox-next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % GALLERY.length);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
