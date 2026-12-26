# Autopilot Design System → Pritom Mondal Portfolio Brief

## Sources
- **Design & Motion Reference:** `https://launch.joinautopilot.com/` (OFF+BRAND Webflow + custom `main.css` design system)
- **Portfolio Content & Assets:** `https://github.com/PritomMondal05/Pritom-Mondal-Lab`

## Route Map
- `/` → `src/app/page.tsx` → `src/components/sites/pritom/PritomPortfolioPage.tsx` (full multi-section portfolio + interactive case study modal for all 20 projects)

## Extracted Design Tokens (from `launch.joinautopilot.com`)
- **Primary Typeface:** `FKGrotesk` (`public/sites/autopilot/fonts/FKGrotesk-Regular.woff2`, weight 400)
- **Fluid Scale:** H1 up to `8.75rem` (`-0.06em`), H2 up to `5rem` (`-0.05em`), H3 up to `3.5rem` (`-0.05em`), H4 up to `2rem` (`-0.04em`), H5 up to `1.375rem` (`-0.02em`), Body `0.875rem–1rem` (`-0.01em`)
- **Theme Rhythm:** Dark (`#0d0d0d` bg / `#f1f2f3` fg) for Preloader, Hero, Sticky Process Steps & Prefooter/Footer; Light (`#fcfcfc` bg / `#0d0d0d` fg) for About Contrast Split, Selected Work, Impact Metrics, Experience Rail & FAQ; Signature Accent `#3cbe69`
- **Signature Visuals & Motion:**
  - 4-layer progressive top backdrop blur curtain (`.ap-top-blur`)
  - Dynamic dark/light floating header with expanding glass pill menu
  - Iridescent masked gradient borders (`.ap-iridescent`)
  - Tilted luminous blurred orbital ellipse (`.ap-orbital-ellipse`, `31deg`)
  - Edge-masked infinite marquee (`.ap-marquee-mask` + `.ap-marquee-track`)
  - Word-by-word blur + clip scroll reveals (`SplitReveal`) & rolling text hover CTAs (`RollButton`)
  - Sticky scroll-driven 3-step showcase (`ProcessStepsSection`) + floating glass CTA banner
  - Stacked monumental H2 Experience & Honors rail with floating preview cards (`StatsAndHonorsSection`)

## Portfolio Assets Copied
- `public/sites/pritom/pritom-portrait.webp`
- `public/sites/pritom/pritom-logo.png`
- `public/sites/pritom/Pritom-Mondal-Resume.pdf`
- `public/sites/pritom/works/` (240 `.webp` case study visuals across all 20 projects in `src/data/portfolio.ts`)
