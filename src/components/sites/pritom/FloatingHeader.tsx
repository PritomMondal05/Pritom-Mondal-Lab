"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { RollButton } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Selected Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About & Skills", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export function FloatingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerTheme, setHeaderTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const checkTheme = () => {
      const probeY = 48;
      const sections = document.querySelectorAll<HTMLElement>("[data-section-theme]");
      let active: "dark" | "light" = "dark";
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const val = sec.dataset.sectionTheme;
          if (val === "light" || val === "dark") {
            active = val;
          }
        }
      });
      setHeaderTheme(active);
    };

    checkTheme();
    window.addEventListener("scroll", checkTheme, { passive: true });
    window.addEventListener("resize", checkTheme);
    return () => {
      window.removeEventListener("scroll", checkTheme);
      window.removeEventListener("resize", checkTheme);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isLight = headerTheme === "light";

  return (
    <>
      {/* Autopilot 4-layer Progressive Top Backdrop Blur Curtain */}
      <div className="ap-top-blur" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <header
        data-theme={headerTheme}
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none transition-colors duration-300"
        style={{ backgroundColor: "transparent" }}
      >
        <div className="ap-container pt-4 sm:pt-5 flex items-start justify-between gap-3">
          {/* Left: Logo Emblem + Autopilot Expandable Pill Menu */}
          <div className="flex items-start gap-2 pointer-events-auto">
            <a
              href="#top"
              aria-label="Pritom Mondal Home"
              onClick={() => setMenuOpen(false)}
              className={cn(
                "ap-iridescent h-11 w-11 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 shrink-0",
                isLight
                  ? "bg-[#fcfcfc]/80 hover:bg-[#1010100d] [--iridescent-color:#0d0d0d]"
                  : "bg-[#181818]/75 hover:bg-[#f1f2f31a] [--iridescent-color:#f1f2f3]"
              )}
            >
              <img
                src={SOCIAL_LINKS.logo}
                alt="Pritom Mondal Logo"
                className={cn(
                  "w-6 h-6 object-contain transition-all duration-300",
                  isLight ? "invert-0" : "invert brightness-200"
                )}
              />
            </a>

            {/* Autopilot Expanding Nav Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className={cn(
                  "ap-iridescent h-11 px-4 rounded-full inline-flex items-center gap-2 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer ap-body-sm",
                  isLight
                    ? "bg-[#fcfcfc]/80 text-[#0d0d0d] hover:bg-[#1010100d] [--iridescent-color:#0d0d0d]"
                    : "bg-[#181818]/75 text-[#f1f2f3] hover:bg-[#f1f2f31a] [--iridescent-color:#f1f2f3]"
                )}
              >
                {menuOpen ? (
                  <X className="w-4 h-4 shrink-0" />
                ) : (
                  <Menu className="w-4 h-4 shrink-0" />
                )}
                <span>{menuOpen ? "Close" : "Menu"}</span>
              </button>

              {/* Dropdown Glass Panel */}
              <nav
                aria-label="Primary navigation"
                className={cn(
                  "ap-iridescent absolute top-13 left-0 w-[min(17.5rem,calc(100vw-2rem))] rounded-[1.25rem] p-3 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] origin-top-left",
                  isLight
                    ? "bg-[#fcfcfc]/92 text-[#0d0d0d] shadow-[0_24px_60px_rgba(0,0,0,0.12)] [--iridescent-color:#0d0d0d]"
                    : "bg-[#141414]/92 text-[#f1f2f3] shadow-[0_24px_60px_rgba(0,0,0,0.45)] [--iridescent-color:#f1f2f3]",
                  menuOpen
                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                )}
              >
                <div className="flex flex-col gap-0.5">
                  {NAV_ITEMS.map((item, idx) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "group flex items-center justify-between px-3.5 py-2.5 rounded-xl ap-body transition-colors duration-200",
                        isLight
                          ? "text-[#0d0d0d]/85 hover:text-[#0d0d0d] hover:bg-[#10101008]"
                          : "text-[#f1f2f3]/80 hover:text-[#f1f2f3] hover:bg-[#f1f2f30f]"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="ap-body-xs opacity-40 group-hover:opacity-80 tabular-nums">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </div>

                <div
                  className={cn(
                    "mt-2.5 pt-2.5 border-t px-3.5 pb-1 flex items-center justify-between gap-2",
                    isLight ? "border-black/10" : "border-white/10"
                  )}
                >
                  <span className="inline-flex items-center gap-2 ap-body-xs opacity-70">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3cbe69] shadow-[0_0_8px_#3cbe69]" />
                    Dhaka · Open to Work
                  </span>
                  <a
                    href={SOCIAL_LINKS.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ap-body-xs underline underline-offset-4 opacity-85 hover:opacity-100"
                  >
                    CV ↗
                  </a>
                </div>
              </nav>
            </div>
          </div>

          {/* Right: Subtle Availability Pill + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 pointer-events-auto">
            <div
              className={cn(
                "hidden md:inline-flex items-center gap-2 h-11 px-4 rounded-full backdrop-blur-md ap-body-xs transition-colors duration-300",
                isLight
                  ? "bg-[#10101008] text-[#0d0d0d]/70"
                  : "bg-[#0d0d0d]/45 text-[#f1f2f3]/80"
              )}
            >
              <span className="w-2 h-2 rounded-full bg-[#3cbe69] animate-pulse" />
              <span>Available for UI/UX &amp; Creative Dev</span>
            </div>

            <RollButton
              href={SOCIAL_LINKS.resume}
              external
              variant={isLight ? "ghost-light" : "ghost-dark"}
              size="md"
              className="hidden sm:inline-flex"
            >
              Resume
            </RollButton>

            <RollButton
              href="#contact"
              variant={isLight ? "solid-dark" : "solid-light"}
              size="md"
            >
              Let&apos;s Talk
            </RollButton>
          </div>
        </div>
      </header>
    </>
  );
}
