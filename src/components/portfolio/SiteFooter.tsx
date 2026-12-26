import React from "react";
import { SOCIAL_LINKS } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      tabIndex={-1}
      className="bg-gray-100 px-4 pt-10 md:pt-16 pb-10 md:pb-12 outline-none"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-16 md:gap-48">
        {/* Giant Minimal Editorial CTA */}
        <div>
          <h2 className="as-2xl font-light leading-[1.1] tracking-[-2px] md:tracking-[-2.56px] text-[#111111]">
            Connect, collaborate,
            <br />
            or just say hello
          </h2>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="hidden md:block as-2xl font-light text-[#b2b2b2] hover:text-[#111111] transition-colors mt-1"
          >
            {SOCIAL_LINKS.email}
          </a>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            aria-label={`Email ${SOCIAL_LINKS.email}`}
            className="block md:hidden as-2xl font-light text-[#b2b2b2] hover:text-[#111111] transition-colors mt-1"
          >
            Email
          </a>
        </div>

        {/* Bottom Row: Giant Social Links Left + Metadata Right */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block as-2xl font-light text-[#b2b2b2] hover:text-[#111111] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={SOCIAL_LINKS.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="block as-2xl font-light text-[#b2b2b2] hover:text-[#111111] transition-colors"
            >
              Behance
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block as-2xl font-light text-[#b2b2b2] hover:text-[#111111] transition-colors"
            >
              GitHub
            </a>
          </div>

          <div className="flex flex-col gap-1 md:items-end md:text-right as-sm text-[#111111]">
            <a
              href={SOCIAL_LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-gray-500 transition-colors"
            >
              Resume PDF ↗
            </a>
            <p className="text-gray-500">
              © 2026 Pritom Mondal · PGXR Studio · Dhaka, BD
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
