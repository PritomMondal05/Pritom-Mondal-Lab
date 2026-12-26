"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

interface ExplorationItem {
  src: string;
  alt: string;
  caption: string;
}

interface ExplorationsTileProps {
  items: ExplorationItem[];
}

export function ExplorationsTile({ items }: ExplorationsTileProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((i) => (i === null ? null : (i + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx, items.length]);

  return (
    <>
      <div>
        <div className="aspect-[3/4] rounded-lg mb-3 grid grid-cols-2 gap-1">
          {items.slice(0, 4).map((item, idx) => (
            <button
              key={item.src}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setActiveIdx(idx)}
              className="relative overflow-hidden rounded-lg bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] cursor-pointer group"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
        <p className="as-sm font-medium text-[#111111]">Explorations</p>
        <p className="as-xs text-gray-400 mt-0.5">
          Design passions &amp; visual archive
        </p>
      </div>

      {/* Minimal White/Dark Lightbox Dialog */}
      {activeIdx !== null && items[activeIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIdx(null);
          }}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setActiveIdx(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={items[activeIdx].src}
            alt={items[activeIdx].alt}
            className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
          />

          <div className="mt-4 flex items-center gap-4 text-white/80 as-xs">
            <button
              type="button"
              aria-label="Previous exploration"
              onClick={() =>
                setActiveIdx((activeIdx - 1 + items.length) % items.length)
              }
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span>
              {items[activeIdx].caption} · {activeIdx + 1} / {items.length}
            </span>
            <button
              type="button"
              aria-label="Next exploration"
              onClick={() => setActiveIdx((activeIdx + 1) % items.length)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
