"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "#contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowSticky(window.scrollY > 130);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/work") return pathname === "/work" || pathname.startsWith("/work/");
    if (href === "/about") return pathname === "/about";
    return false;
  };

  const renderNav = () => (
    <nav aria-label="Main" className="flex gap-4 md:gap-5 shrink-0">
      {NAV_LINKS.map((item) => {
        const active = isActive(item.href);
        if (item.href.startsWith("#")) {
          return (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors as-sm md:as-md text-gray-400 hover:text-[#111111]"
            >
              {item.label}
            </a>
          );
        }
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "transition-colors as-sm md:as-md",
              active
                ? "text-[#111111]"
                : "text-gray-400 hover:text-[#111111]"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Primary Static Header (Exact arturospatino.com layout with Pritom signature logo) */}
      <header className="px-4 py-4 border-b border-gray-100 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 items-start md:items-end justify-between gap-4">
          <Link
            href="/"
            aria-label="Pritom Mondal — Home"
            className="flex items-end gap-3 w-fit group transition-opacity hover:opacity-75"
          >
            <img
              src={SOCIAL_LINKS.logo}
              alt="Pritom Mondal Logo"
              className="h-11 md:h-13 w-auto object-contain block"
            />
            <span className="block as-xs text-gray-400 pb-1">
              — Dhaka, BD
            </span>
          </Link>
          <div className="md:justify-end flex">{renderNav()}</div>
        </div>
      </header>

      {/* Scroll-Triggered Sticky Mini Header (Slides down cleanly on scroll) */}
      <header
        aria-hidden={!showSticky}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-4 py-3 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          showSticky ? "translate-y-0" : "-translate-y-full pointer-events-none"
        )}
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center gap-2 justify-between">
          <Link
            href="/"
            aria-label="Pritom Mondal — Home"
            className="w-fit transition-opacity hover:opacity-75"
          >
            <img
              src={SOCIAL_LINKS.logo}
              alt="Pritom Mondal Logo"
              className="h-9 w-auto object-contain block"
            />
          </Link>
          {renderNav()}
        </div>
      </header>
    </>
  );
}
