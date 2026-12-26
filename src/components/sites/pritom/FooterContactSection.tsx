"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { PORTFOLIO_PROJECTS, SOCIAL_LINKS } from "@/data/portfolio";
import { EyebrowPill, RollButton, SplitReveal } from "./MotionPrimitives";

export function FooterContactSection() {
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    contact: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const previewCards = [
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-uiux-fundbridge"),
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-uiux-connectcare"),
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ firstName: "", lastName: "", contact: "", message: "" });
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <footer
      id="contact"
      data-theme="dark"
      data-section-theme="dark"
      className="relative bg-[#0d0d0d] text-[#f1f2f3] overflow-hidden pt-20 sm:pt-28 pb-10"
    >
      {/* Autopilot Atmospheric Prefooter Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[65vw] h-[42rem] rounded-full opacity-45 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(60,190,105,0.22) 0%, rgba(241,242,243,0.08) 45%, transparent 72%)",
        }}
      />

      {/* Deep Obsidian Bottom Fade (.footer_bg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-transparent via-[#010101]/80 to-[#010101]"
      />

      <div className="ap-container relative z-10 space-y-20 sm:space-y-28">
        {/* ================================================================
            Prefooter Lockup + Interactive Contact Form + Angled Work Cards
            ================================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Prefooter Headline & Contact Channels */}
          <div className="lg:col-span-6 space-y-7">
            <EyebrowPill label="Let's Connect" dotColor="green" />

            <SplitReveal
              as="h2"
              text="Launch your next product with Pritom."
              className="ap-h2 text-[#f1f2f3] max-w-[13ch]"
            />

            <p className="ap-body-lg text-[#f1f2f3]/60 max-w-[29rem]">
              Have a product interface, design system, interactive web build, or
              conference identity in mind? Send a message or reach out directly.
            </p>

            {/* Direct Info Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-[30rem]">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="ap-iridescent p-4 rounded-2xl bg-[#f1f2f308] hover:bg-[#f1f2f312] transition-colors flex items-center gap-3 [--iridescent-color:#f1f2f3]"
              >
                <Mail className="w-4 h-4 text-[#3cbe69] shrink-0" />
                <div className="min-w-0">
                  <span className="ap-body-xs text-[#f1f2f3]/45 block">
                    Email
                  </span>
                  <span className="ap-body-sm text-[#f1f2f3] truncate block">
                    {SOCIAL_LINKS.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${SOCIAL_LINKS.phone.replace(/\s+/g, "")}`}
                className="ap-iridescent p-4 rounded-2xl bg-[#f1f2f308] hover:bg-[#f1f2f312] transition-colors flex items-center gap-3 [--iridescent-color:#f1f2f3]"
              >
                <Phone className="w-4 h-4 text-[#3cbe69] shrink-0" />
                <div className="min-w-0">
                  <span className="ap-body-xs text-[#f1f2f3]/45 block">
                    Phone
                  </span>
                  <span className="ap-body-sm text-[#f1f2f3] truncate block">
                    {SOCIAL_LINKS.phone}
                  </span>
                </div>
              </a>

              <div className="ap-iridescent sm:col-span-2 p-4 rounded-2xl bg-[#f1f2f306] flex items-center justify-between gap-3 [--iridescent-color:#f1f2f3]">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#3cbe69] shrink-0" />
                  <span className="ap-body-sm text-[#f1f2f3]/80">
                    {SOCIAL_LINKS.location} · Remote Worldwide
                  </span>
                </div>
                <span className="ap-body-xs text-[#3cbe69]">PGXR Studio</span>
              </div>
            </div>

            {/* Subtle Angled Visual Preview Cards (.prefooter_phones homage) */}
            <div className="hidden lg:flex items-center gap-4 pt-4">
              {previewCards.map(
                (proj, idx) =>
                  proj && (
                    <div
                      key={proj.id}
                      className="ap-iridescent w-48 aspect-[16/10] rounded-2xl overflow-hidden bg-[#181818] shadow-[0_24px_60px_rgba(0,0,0,0.6)] [--iridescent-color:#f1f2f3]"
                      style={{
                        transform: idx === 0 ? "rotate(-2.5deg)" : "rotate(2deg)",
                      }}
                    >
                      <img
                        src={proj.cover}
                        alt={proj.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top opacity-85"
                      />
                    </div>
                  )
              )}
            </div>
          </div>

          {/* Right: Autopilot Dark Glass Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="ap-iridescent rounded-[1.75rem] p-6 sm:p-8 bg-[#151515]/85 backdrop-blur-xl space-y-5 [--iridescent-color:#f1f2f3]"
            >
              <div className="space-y-1">
                <h3 className="ap-h4 text-[#f1f2f3]">Send a Message</h3>
                <p className="ap-body-sm text-[#f1f2f3]/55">
                  Share your project details, timeline, or collaboration idea.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  placeholder="First Name"
                  value={formState.firstName}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, firstName: e.target.value }))
                  }
                  className="h-12 px-4 rounded-xl bg-[#f1f2f308] border border-white/10 focus:border-white/35 focus:outline-none text-[#f1f2f3] placeholder:text-[#f1f2f3]/40 ap-body-sm transition-colors"
                />
                <input
                  type="text"
                  required
                  placeholder="Last Name"
                  value={formState.lastName}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, lastName: e.target.value }))
                  }
                  className="h-12 px-4 rounded-xl bg-[#f1f2f308] border border-white/10 focus:border-white/35 focus:outline-none text-[#f1f2f3] placeholder:text-[#f1f2f3]/40 ap-body-sm transition-colors"
                />
              </div>

              <input
                type="text"
                required
                placeholder="Email or Phone Number"
                value={formState.contact}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, contact: e.target.value }))
                }
                className="w-full h-12 px-4 rounded-xl bg-[#f1f2f308] border border-white/10 focus:border-white/35 focus:outline-none text-[#f1f2f3] placeholder:text-[#f1f2f3]/40 ap-body-sm transition-colors"
              />

              <textarea
                required
                rows={4}
                placeholder="Tell me about your product, timeline, or goals..."
                value={formState.message}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, message: e.target.value }))
                }
                className="w-full p-4 rounded-xl bg-[#f1f2f308] border border-white/10 focus:border-white/35 focus:outline-none text-[#f1f2f3] placeholder:text-[#f1f2f3]/40 ap-body-sm transition-colors resize-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <RollButton type="submit" variant="solid-light" size="lg">
                  Send Message
                </RollButton>

                {submitted && (
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#3cbe69]/15 border border-[#3cbe69]/40 text-[#3cbe69] ap-body-xs animate-in fade-in duration-300">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Message received! I&apos;ll get back soon.</span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* ================================================================
            Autopilot Structured Dark Footer Grid (.footer_layout)
            ================================================================ */}
        <div className="pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-12 gap-8 items-start">
          {/* Navigation */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <p className="ap-body-xs uppercase tracking-[0.08em] text-[#f1f2f3]/40">
              Explore
            </p>
            <ul className="space-y-2 ap-body-sm text-[#f1f2f3]/75">
              <li>
                <a href="#work" className="hover:text-[#f1f2f3] transition-colors">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#f1f2f3] transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#f1f2f3] transition-colors">
                  About &amp; Skills
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#f1f2f3] transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#f1f2f3] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <p className="ap-body-xs uppercase tracking-[0.08em] text-[#f1f2f3]/40">
              Connect
            </p>
            <ul className="space-y-2 ap-body-sm text-[#f1f2f3]/75">
              <li>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Behance
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.dribbble}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Dribbble
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  X / Twitter
                </a>
              </li>
            </ul>
          </div>

          {/* Credentials */}
          <div className="col-span-2 md:col-span-4 space-y-3">
            <p className="ap-body-xs uppercase tracking-[0.08em] text-[#f1f2f3]/40">
              Studio &amp; Academic
            </p>
            <p className="ap-body-xs text-[#f1f2f3]/50 leading-relaxed max-w-[24rem]">
              Pritom Mondal — UI/UX &amp; Visual Designer, Web Developer &amp;
              HCI Researcher. B.Sc. Computer Science &amp; Engineering at BRAC
              University. Founder &amp; Creative Director of PGXR Studio.
            </p>
            <a
              href={SOCIAL_LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block ap-body-sm text-[#3cbe69] hover:underline underline-offset-4"
            >
              Download Resume PDF ↗
            </a>
          </div>

          {/* Brand Emblem + Copyright */}
          <div className="col-span-2 md:col-span-4 flex flex-col md:items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={SOCIAL_LINKS.logo}
                alt="Pritom Mondal Logo"
                className="w-8 h-8 object-contain invert brightness-200"
              />
              <span className="ap-h5 text-[#f1f2f3]">Pritom Mondal</span>
            </div>
            <p className="ap-body-xs text-[#f1f2f3]/40 md:text-right">
              Copyright © 2026 Pritom Mondal Design. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
