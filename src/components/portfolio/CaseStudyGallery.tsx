"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { ProjectSection } from "@/data/portfolio";
import { PaletteSwatch } from "@/data/caseStudies";
import { FadeUp } from "./Motion";
import { cn } from "@/lib/utils";

interface CaseStudyGalleryProps {
  projectTitle: string;
  sections: ProjectSection[];
  palette: PaletteSwatch[];
}

export function CaseStudyGallery({
  projectTitle,
  sections,
  palette,
}: CaseStudyGalleryProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const flatImages = sections.flatMap((s) =>
    s.images.map((img) => ({
      url: img.url,
      name: img.name,
      sectionTitle: s.title,
    }))
  );
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % flatImages.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + flatImages.length) % flatImages.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, flatImages.length]);

  const openByUrl = (url: string) => {
    const idx = flatImages.findIndex((item) => item.url === url);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  const copyHex = (hex: string) => {
    try {
      navigator.clipboard.writeText(hex);
    } catch {
      // ignore
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <>
      {/* Minimal Color Tokens Row */}
      <section className="px-4 py-10 md:py-12 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <div className="md:sticky md:self-start md:top-20">
            <p className="as-lg text-black">Visual System</p>
            {copiedHex && (
              <p className="as-xs text-gray-500 mt-1 inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-[#111111]" />
                Copied {copiedHex}
              </p>
            )}
          </div>

          <FadeUp>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {palette.map((swatch) => (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() => copyHex(swatch.hex)}
                  title={`Click to copy ${swatch.hex}`}
                  className="group text-left cursor-pointer"
                >
                  <div
                    className="h-16 rounded-lg border border-gray-200 mb-2 transition-transform duration-300 group-hover:scale-[1.02]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <p className="as-xs font-medium text-[#111111] truncate">
                    {swatch.name}
                  </p>
                  <p className="text-[12px] font-mono text-gray-400">
                    {swatch.hex}
                  </p>
                </button>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Sectioned Full-Resolution Galleries */}
      {sections.map((section, sIdx) => {
        const gridCols = {
          "grid-1-wide": "grid-cols-1",
          "grid-2-col": "grid-cols-1 md:grid-cols-2",
          "grid-3-col": "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
          "grid-4-col": "grid-cols-1 sm:grid-cols-2 md:grid-cols-4",
        }[section.layout];

        return (
          <section
            key={`${section.title}-${sIdx}`}
            className="px-4 py-10 md:py-14 border-t border-gray-100"
          >
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-2">
                <p className="as-lg text-black">{section.title}</p>
                {section.description && (
                  <p className="as-sm text-gray-500 leading-relaxed">
                    {section.description}
                  </p>
                )}
              </div>

              <FadeUp>
                <div className={cn("grid gap-2 sm:gap-3", gridCols)}>
                  {section.images.map((img, iIdx) => (
                    <button
                      key={`${img.url}-${iIdx}`}
                      type="button"
                      onClick={() => openByUrl(img.url)}
                      aria-label={`Zoom ${img.name || projectTitle}`}
                      className="group relative rounded-lg overflow-hidden bg-gray-100 border border-gray-100 cursor-zoom-in block w-full text-left"
                    >
                      <img
                        src={img.url}
                        alt={img.name || section.title}
                        loading="lazy"
                        className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </button>
                  ))}
                </div>
              </FadeUp>
            </div>
          </section>
        );
      })}

      {/* Clean Minimal Lightbox */}
      {lightboxIdx !== null && flatImages[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/88 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={flatImages[lightboxIdx].url}
            alt={flatImages[lightboxIdx].name}
            className="max-w-full max-h-[82vh] object-contain rounded-lg shadow-2xl"
          />

          {flatImages.length > 1 && (
            <div className="mt-4 flex items-center gap-4 text-white/80 as-xs">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + flatImages.length) % flatImages.length
                  )
                }
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span>
                {flatImages[lightboxIdx].sectionTitle} · {lightboxIdx + 1} /{" "}
                {flatImages.length}
              </span>
              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % flatImages.length)
                }
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
