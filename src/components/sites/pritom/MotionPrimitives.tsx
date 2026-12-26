"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* --------------------------------------------------------------------------
   IntersectionObserver hook for Autopilot scroll reveals
   -------------------------------------------------------------------------- */
export function useInView(threshold = 0.14) {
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
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/* --------------------------------------------------------------------------
   SplitReveal — Word-by-word blur + translateY(110%) reveal
   -------------------------------------------------------------------------- */
interface SplitRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  staggerMs?: number;
  delayMs?: number;
  immediate?: boolean;
}

export function SplitReveal({
  text,
  as: Tag = "h2",
  className,
  staggerMs = 45,
  delayMs = 0,
  immediate = false,
}: SplitRevealProps) {
  const { ref, visible } = useInView(0.12);
  const isShown = immediate || visible;
  const words = text.split(" ");

  return (
    <div ref={ref} className="inline-block w-full">
      <Tag className={className}>
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.26em] last:mr-0"
          >
            <span
              className={cn("ap-split-word", isShown && "is-visible")}
              style={{
                animationDelay: `${delayMs + index * staggerMs}ms`,
              }}
            >
              {word}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

/* --------------------------------------------------------------------------
   EyebrowPill — Autopilot signature 2.5rem pill badge with clip-slide reveal
   -------------------------------------------------------------------------- */
interface EyebrowPillProps {
  label: string;
  dotColor?: "green" | "muted";
  className?: string;
}

export function EyebrowPill({
  label,
  dotColor = "muted",
  className,
}: EyebrowPillProps) {
  const { ref, visible } = useInView(0.15);

  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center gap-2.5 overflow-hidden pb-1 -mb-1",
        className
      )}
    >
      <div
        className={cn(
          "ap-eyebrow-reveal ap-iridescent inline-flex items-center gap-2 h-9 px-3.5 rounded-full ap-body-sm whitespace-nowrap",
          "bg-[var(--color-bg-muted)] text-[var(--color-fg-muted)]",
          visible && "is-visible"
        )}
      >
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full shrink-0",
            dotColor === "green"
              ? "bg-[#3cbe69] shadow-[0_0_8px_#3cbe69]"
              : "bg-current opacity-55"
          )}
        />
        <span>{label}</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   RollButton — Autopilot rolling-text magnetic CTA button with iridescent edge
   -------------------------------------------------------------------------- */
interface RollButtonProps {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: "solid-light" | "solid-dark" | "ghost-dark" | "ghost-light";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
}

export function RollButton({
  children,
  href,
  onClick,
  variant = "solid-light",
  size = "md",
  external = false,
  showArrow = true,
  className,
  type = "button",
}: RollButtonProps) {
  const sizeClasses = {
    sm: "h-9 px-4 text-[0.84rem] gap-1.5",
    md: "h-11 px-5 text-[0.94rem] gap-2",
    lg: "h-13 px-6 text-[1rem] gap-2.5",
  }[size];

  const variantClasses = {
    "solid-light":
      "bg-[#f1f2f3] text-[#0d0d0d] hover:bg-[#dcdde0] [--iridescent-color:#0d0d0d]",
    "solid-dark":
      "bg-[#0d0d0d] text-[#f1f2f3] hover:bg-[#1c1c1c] [--iridescent-color:#f1f2f3]",
    "ghost-dark":
      "bg-[#f1f2f30a] text-[#f1f2f3] hover:bg-[#f1f2f31a] backdrop-blur-md [--iridescent-color:#f1f2f3]",
    "ghost-light":
      "bg-[#10101008] text-[#0d0d0d] hover:bg-[#10101014] backdrop-blur-md [--iridescent-color:#0d0d0d]",
  }[variant];

  const sharedClasses = cn(
    "group ap-roll-trigger ap-iridescent inline-flex items-center justify-center rounded-full font-normal tracking-[-0.015em] transition-all duration-300 cursor-pointer select-none whitespace-nowrap",
    sizeClasses,
    variantClasses,
    className
  );

  const inner = (
    <>
      <span className="ap-roll-text">
        <span className="ap-roll-text-primary">{children}</span>
        <span className="ap-roll-text-clone" aria-hidden="true">
          {children}
        </span>
      </span>
      {showArrow && (
        <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    const isInternal = href.startsWith("/") && !external;
    if (isInternal) {
      return (
        <Link href={href} onClick={onClick} className={sharedClasses}>
          {inner}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={sharedClasses}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={sharedClasses}>
      {inner}
    </button>
  );
}

/* --------------------------------------------------------------------------
   CountUpMetric — Eased numeric reveal for Autopilot Stats section
   -------------------------------------------------------------------------- */
interface CountUpMetricProps {
  target: number;
  suffix?: string;
  className?: string;
}

export function CountUpMetric({
  target,
  suffix = "",
  className,
}: CountUpMetricProps) {
  const { ref, visible } = useInView(0.2);
  const [display, setDisplay] = useState(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!visible || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 1200;
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, target]);

  return (
    <div ref={ref} className={className}>
      {display.toLocaleString()}
      {suffix}
    </div>
  );
}
