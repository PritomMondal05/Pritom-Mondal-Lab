"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* --------------------------------------------------------------------------
   SplitHeadline — Arturo Spatino's signature two-tone character reveal H1
   -------------------------------------------------------------------------- */
export interface HeadlineSegment {
  text: string;
  muted?: boolean;
}

interface SplitHeadlineProps {
  segments: HeadlineSegment[];
  className?: string;
}

export function SplitHeadline({ segments, className }: SplitHeadlineProps) {
  const fullText = segments.map((s) => s.text).join("");

  // Flatten into words with per-character delay index
  let charCounter = 0;
  const renderedWords: React.ReactNode[] = [];

  segments.forEach((seg, sIdx) => {
    const tokens = seg.text.split(/(\s+)/);
    tokens.forEach((token, tIdx) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        renderedWords.push(
          <span
            key={`sp-${sIdx}-${tIdx}`}
            style={{ display: "inline-block" }}
          >
            &nbsp;
          </span>
        );
        return;
      }

      const chars = Array.from(token).map((ch, cIdx) => {
        const delayMs = charCounter * 16;
        charCounter += 1;
        return (
          <span
            key={`ch-${sIdx}-${tIdx}-${cIdx}`}
            className={cn(
              "as-char",
              seg.muted ? "text-[#b2b2b2]" : "text-[#111111]"
            )}
            style={{ animationDelay: `${delayMs}ms` }}
          >
            {ch}
          </span>
        );
      });

      renderedWords.push(
        <span
          key={`w-${sIdx}-${tIdx}`}
          aria-hidden="true"
          style={{ display: "inline-block", whiteSpace: "nowrap" }}
        >
          {chars}
        </span>
      );
    });
  });

  return (
    <h1 className={cn("as-2xl font-normal leading-none", className)}>
      <span className="sr-only">{fullText}</span>
      {renderedWords}
    </h1>
  );
}

/* --------------------------------------------------------------------------
   FadeUp — Subtle 18px upward fade reveal matching arturospatino.com
   -------------------------------------------------------------------------- */
interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function FadeUp({ children, className, delayMs = 0 }: FadeUpProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -3% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("as-fade-up", visible && "is-visible", className)}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
