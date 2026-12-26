"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FeaturedSlide {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  cover: string;
}

interface FeaturedShowcaseBannerProps {
  slides: FeaturedSlide[];
}

export function FeaturedShowcaseBanner({
  slides,
}: FeaturedShowcaseBannerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[activeIdx] ?? slides[0];
  if (!current) return null;

  const goPrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      <div className="relative w-full aspect-[16/10] md:aspect-[16/9] rounded-lg overflow-hidden bg-gray-100 group">
        {/* Smooth Cross-Fading Project Covers */}
        {slides.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <Link
              key={slide.id}
              href={`/work/${slide.slug}`}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              className={cn(
                "absolute inset-0 block transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive
                  ? "opacity-100 scale-100 z-10"
                  : "opacity-0 scale-[1.02] pointer-events-none z-0"
              )}
            >
              <img
                src={slide.cover}
                alt={slide.title}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </Link>
          );
        })}

        {/* Minimal Top-Right Slide Controls & Indicator */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous featured project"
            onClick={goPrev}
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next featured project"
            onClick={goNext}
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Desktop Bottom Editorial Overlay */}
        <Link
          href={`/work/${current.slug}`}
          className="hidden md:flex absolute inset-x-0 bottom-0 z-20 items-end justify-between gap-4 p-6 bg-gradient-to-t from-black/70 via-black/25 to-transparent text-white [text-shadow:0_1px_12px_rgba(0,0,0,.55)]"
        >
          <div key={current.id} className="animate-in fade-in duration-500">
            <p className="as-md font-medium">{current.title}</p>
            <p className="as-sm text-white/80 mt-0.5">{current.subtitle}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show ${s.title}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveIdx(idx);
                  }}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                    idx === activeIdx
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/45 hover:bg-white/80"
                  )}
                />
              ))}
            </div>
            <span className="as-sm text-white/85 transition-colors group-hover:text-white shrink-0">
              View case study →
            </span>
          </div>
        </Link>
      </div>

      {/* Mobile Caption + Progress Dots */}
      <div className="md:hidden mt-3 flex items-center justify-between gap-3">
        <Link href={`/work/${current.slug}`} className="min-w-0">
          <p className="as-sm font-medium text-[#111111] truncate">
            {current.title}
          </p>
          <p className="as-xs text-gray-400 mt-0.5 truncate">
            {current.subtitle}
          </p>
        </Link>
        <div className="flex items-center gap-1.5 shrink-0">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Show ${s.title}`}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                idx === activeIdx ? "w-5 bg-[#111111]" : "w-1.5 bg-gray-300"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
