"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { PORTFOLIO_FAQS } from "@/data/portfolio";
import { EyebrowPill, SplitReveal } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-theme="light"
      data-section-theme="light"
      className="bg-[#fcfcfc] text-[#0d0d0d] pt-8 pb-24 sm:pb-32"
    >
      <div className="ap-container space-y-10">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-4">
            <EyebrowPill label="Questions & Capabilities" />
            <SplitReveal
              as="h3"
              text="Everything you need to know before we collaborate."
              className="ap-h3 text-[#0d0d0d] max-w-[22ch]"
            />
          </div>
          <p className="ap-body-sm text-[#0d0d0d]/45 tabular-nums">
            Showing {PORTFOLIO_FAQS.length} out of {PORTFOLIO_FAQS.length} items
          </p>
        </div>

        {/* Exact Autopilot Hairline Top-Bordered Accordion (.faq_cl_wrap) */}
        <div className="border-t border-black/[0.12] divide-y divide-black/[0.09]">
          {PORTFOLIO_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question} className="group">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer"
                >
                  <span className="ap-h5 text-[#0d0d0d] group-hover:text-[#0d0d0d]/75 transition-colors pr-4">
                    {item.question}
                  </span>

                  {/* Circular Iridescent Icon (.accordion_summary_icon) */}
                  <span
                    className={cn(
                      "ap-iridescent w-10 h-10 rounded-full shrink-0 flex items-center justify-center transition-all duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] [--iridescent-color:#0d0d0d]",
                      isOpen
                        ? "bg-[#0d0d0d] text-[#f1f2f3]"
                        : "bg-[#10101008] text-[#0d0d0d] group-hover:bg-[#10101014]"
                    )}
                  >
                    <Plus
                      className={cn(
                        "w-4 h-4 transition-transform duration-400 ease-[cubic-bezier(0.19,1,0.22,1)]",
                        isOpen ? "rotate-45" : "rotate-0"
                      )}
                    />
                  </span>
                </button>

                <div className="ap-accordion-panel" data-open={isOpen}>
                  <div className="ap-accordion-inner">
                    <p className="ap-body-lg text-[#0d0d0d]/65 pb-7 max-w-[46rem]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
