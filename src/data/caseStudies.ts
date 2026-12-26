import { PORTFOLIO_PROJECTS, PortfolioProject } from "./portfolio";

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
  tints: [string, string, string, string, string];
}

export interface CaseStudyBreakdown {
  slug: string;
  projectId: string;
  accentHex: string;
  kicker: string;
  client: string;
  role: string;
  timeline: string;
  deliverables: string[];
  contextHeadline: string;
  contextEmphasis: string;
  contextBody: string;
  fourPillars: [string, string, string, string];
  anatomyHeadline: string;
  anatomyEmphasis: string;
  anatomyBody: string;
  anatomySpecs: { label: string; value: string }[];
  paletteHeadline: string;
  paletteEmphasis: string;
  paletteBody: string;
  palette: PaletteSwatch[];
  typeHeadline: string;
  typeEmphasis: string;
  typeBody: string;
  typePrimaryName: string;
  typeSecondaryName: string;
  typeSamples: {
    label: string;
    sample: string;
    spec: string;
  }[];
  rulesHeadline: string;
  rulesEmphasis: string;
  rulesBody: string;
  dos: string[];
  donts: string[];
  outcomes: { metric: string; label: string; detail: string }[];
  finaleQuote: string;
  finaleHeadline: string;
}

const SLUG_MAP: Record<string, string> = {
  "project-uiux-fundbridge": "fundbridge",
  "project-uiux-banik": "banik",
  "project-uiux-graphland": "graphland-web",
  "project-uiux-pocketninja": "pocket-ninja",
  "project-uiux-eventverse": "bracu-eventverse",
  "project-uiux-connectcare": "connectcare",
  "project-uiux-personalweb": "personal-website",
  "project-uiux-alumnet": "alumnet",
  "project-social-bucc": "bucc-social",
  "project-social-graphland": "graphland-brand",
  "project-social-intrahactive": "intrahactive",
  "project-social-bitbattles": "bit-battles",
  "project-social-adalovelace": "ada-lovelace-mindstorm",
  "project-social-devchangemakers": "dev-change-makers",
  "project-social-basisbracu": "basis-bracu",
  "project-social-shahitto": "shahitto-sandarshana",
  "project-event-cndb2026": "cloud-native-days-2026",
  "project-event-kcd2024": "kcd-dhaka-2024",
  "project-event-kcdchattogram2024": "kcd-chattogram-2024",
  "project-event-nasa2024": "nasa-space-apps-2024",
};

interface CustomMeta {
  accentHex: string;
  client: string;
  role: string;
  deliverables: string[];
  contextHeadline: string;
  contextEmphasis: string;
  contextBody: string;
  fourPillars: [string, string, string, string];
  palette: PaletteSwatch[];
  typePrimaryName: string;
  typeSecondaryName: string;
  outcomes: { metric: string; label: string; detail: string }[];
  finaleQuote: string;
}

const CUSTOM_OVERRIDES: Partial<Record<string, CustomMeta>> = {
  "project-uiux-fundbridge": {
    accentHex: "#3CBE69",
    client: "FundBridge Fintech",
    role: "Lead UI/UX Designer & System Architect",
    deliverables: [
      "Web Landing Architecture",
      "Admin Portal & Auth Flows",
      "Financial Analytics Tables",
      "Figma Component Library",
    ],
    contextHeadline: "Student founders rarely fail on ideas. They stall on",
    contextEmphasis: "trust and capital visibility.",
    contextBody:
      "FundBridge connects student entrepreneurs and angel investors through milestone-driven crowdfunding. Both founders and investors needed an interface that turns opaque capital commitments into transparent, high-trust dashboards—without drowning newcomers in institutional clutter.",
    fourPillars: [
      "Capital transparency",
      "Milestone trust",
      "High-density clarity",
      "Frictionless onboarding",
    ],
    palette: [
      {
        name: "Signal Emerald",
        hex: "#3CBE69",
        role: "Positive yield, verified milestones & primary actions",
        tints: ["#EBF8F0", "#B5E7C7", "#6CD190", "#3CBE69", "#1E743D"],
      },
      {
        name: "Ledger Obsidian",
        hex: "#0D1117",
        role: "Primary headlines, admin sidebar & data contrast",
        tints: ["#E6E8EC", "#9EA4B0", "#4A5260", "#1E242E", "#0D1117"],
      },
      {
        name: "Canvas Mist",
        hex: "#F7F8FA",
        role: "Dashboard surfaces, table bands & breathing room",
        tints: ["#FFFFFF", "#F7F8FA", "#ECEFF4", "#DCE2EA", "#C2CBD8"],
      },
      {
        name: "Trust Cobalt",
        hex: "#2563EB",
        role: "Verification states, investor alerts & secondary charts",
        tints: ["#EFF6FF", "#BFDBFE", "#60A5FA", "#2563EB", "#1E40AF"],
      },
    ],
    typePrimaryName: "FK Grotesk / Inter",
    typeSecondaryName: "Tabular Mono Numerals",
    outcomes: [
      {
        metric: "6 Screens",
        label: "End-to-End Fintech System",
        detail:
          "Unified public conversion landing, secure admin login, and multi-panel analytics views.",
      },
      {
        metric: "AA+",
        label: "Accessible Data Contrast",
        detail:
          "Structured tabular numerals and status badges built for zero-ambiguity financial reading.",
      },
      {
        metric: "100%",
        label: "Component Reusability",
        detail:
          "Tokenized Figma design system handed off cleanly for React + Supabase implementation.",
      },
    ],
    finaleQuote: "Trust is designed pixel by pixel.",
  },
  "project-uiux-alumnet": {
    accentHex: "#4F46E5",
    client: "Alumnet University Ecosystem",
    role: "Product Designer & Frontend Architect",
    deliverables: [
      "Portal Entry Experience",
      "Verified Job & Career Board",
      "Alumni Events Hub",
      "Real-Time Messaging UI",
    ],
    contextHeadline: "Graduation shouldn't scatter a campus network. It needs a",
    contextEmphasis: "living community hub.",
    contextBody:
      "Alumnet was conceived to bridge university graduates, current students, and career mentors inside one unified web ecosystem. The challenge was balancing four distinct modules—onboarding, jobs, events, and real-time chat—under one calm, instantly learnable navigation grammar.",
    fourPillars: [
      "Verified identity",
      "Career momentum",
      "Modular cards",
      "Real-time belonging",
    ],
    palette: [
      {
        name: "Campus Indigo",
        hex: "#4F46E5",
        role: "Primary actions, active navigation & alumni badges",
        tints: ["#EEF2FF", "#C7D2FE", "#818CF8", "#4F46E5", "#312E81"],
      },
      {
        name: "Ink Slate",
        hex: "#0F172A",
        role: "Editorial headlines & high-legibility profile cards",
        tints: ["#F1F5F9", "#CBD5E1", "#64748B", "#334155", "#0F172A"],
      },
      {
        name: "Paper Ash",
        hex: "#F8FAFC",
        role: "Clean feed canvas & message thread backgrounds",
        tints: ["#FFFFFF", "#F8FAFC", "#F1F5F9", "#E2E8F0", "#CBD5E1"],
      },
      {
        name: "Active Mint",
        hex: "#10B981",
        role: "Online presence, open job tags & RSVP confirmations",
        tints: ["#ECFDF5", "#A7F3D0", "#34D399", "#10B981", "#065F46"],
      },
    ],
    typePrimaryName: "Plus Jakarta Sans",
    typeSecondaryName: "Inter UI Body",
    outcomes: [
      {
        metric: "4 Core Modules",
        label: "Unified Product Architecture",
        detail:
          "Portal start, career board, events hub, and direct community chat share one visual language.",
      },
      {
        metric: "MERN + Firebase",
        label: "Engineering-Ready UI",
        detail:
          "Designed around real-time listener states, modular profile cards, and responsive breakpoints.",
      },
      {
        metric: "3-Click",
        label: "Job & Event Discovery",
        detail:
          "Reduced navigation depth so graduates reach opportunities or peers in under three interactions.",
      },
    ],
    finaleQuote: "Communities thrive when interfaces stay out of the way.",
  },
  "project-event-cndb2026": {
    accentHex: "#0EA5E9",
    client: "Cloud Native Computing Foundation (Bangladesh)",
    role: "Lead Visual & Event Brand Designer",
    deliverables: [
      "Master Conference Identity",
      "Schedule & Workshop Timelines",
      "Speaker & Sponsor Systems",
      "On-Site Stage & Banner Collateral",
    ],
    contextHeadline: "A national cloud conference speaks to engineers, sponsors, and",
    contextEmphasis: "an entire tech ecosystem.",
    contextBody:
      "Cloud Native Days Bangladesh 2026 is the country's flagship CNCF and DevOps gathering. Every touchpoint—from Call for Speakers and sponsor tiers to workshop timelines and auditorium stage banners—needed one unmistakable architectural grid that felt unmistakably technical yet energetic.",
    fourPillars: [
      "Cloud-native precision",
      "Modular templates",
      "Sponsor hierarchy",
      "Stage-scale legibility",
    ],
    palette: [
      {
        name: "Cloud Cyan",
        hex: "#0EA5E9",
        role: "Primary conference energy, tracks & highlight accents",
        tints: ["#F0F9FF", "#BAE6FD", "#38BDF8", "#0EA5E9", "#0369A1"],
      },
      {
        name: "Cluster Navy",
        hex: "#0B1220",
        role: "Stage backdrops, keynotes & high-contrast dark surfaces",
        tints: ["#E2E8F0", "#94A3B8", "#475569", "#1E293B", "#0B1220"],
      },
      {
        name: "Kubernetes Blue",
        hex: "#326CE5",
        role: "CNCF alignment, speaker lockups & schedule pills",
        tints: ["#EFF6FF", "#BFDBFE", "#60A5FA", "#326CE5", "#1D4ED8"],
      },
      {
        name: "Pure White",
        hex: "#FAFAFA",
        role: "Typography clarity on dark projection screens",
        tints: ["#FFFFFF", "#FAFAFA", "#E5E7EB", "#D1D5DB", "#9CA3AF"],
      },
    ],
    typePrimaryName: "Space Grotesk Display",
    typeSecondaryName: "Inter / Mono Metadata",
    outcomes: [
      {
        metric: "21+ Deliverables",
        label: "Complete Conference Suite",
        detail:
          "Covered banners, workshop schedules, speaker series, sponsor tiers, and quiz winners.",
      },
      {
        metric: "1,000+",
        label: "Community Reach",
        detail:
          "Cohesive visual identity spanning social media rollout through live auditorium photography.",
      },
      {
        metric: "Zero Drift",
        label: "Template Consistency",
        detail:
          "Built reusable Figma grids so last-minute speaker and partner posts shipped in minutes.",
      },
    ],
    finaleQuote: "Great event identities turn a venue into a movement.",
  },
  "project-event-nasa2024": {
    accentHex: "#3B82F6",
    client: "NASA Space Apps Challenge Bangladesh 2024",
    role: "Event Branding & Stage Backdrop Designer",
    deliverables: [
      "Auditorium Wide-Format Backdrops",
      "Social Campaign Series",
      "Registration & Track Visuals",
      "Print-Ready Stage Assets",
    ],
    contextHeadline: "Inspiring 3,000+ builders across Bangladesh starts with a",
    contextEmphasis: "stage built for liftoff.",
    contextBody:
      "For NASA Space Apps Challenge Bangladesh 2024, the visual identity had to bridge cosmic ambition with approachable, hackathon-ready clarity. From massive auditorium stage backdrops photographed by thousands of participants to punchy social track announcements, every composition was engineered for scale.",
    fourPillars: [
      "Cosmic scale",
      "Print-grade clarity",
      "Builder energy",
      "Instant recognition",
    ],
    palette: [
      {
        name: "Orbital Blue",
        hex: "#2563EB",
        role: "NASA mission accent, stage lighting & track badges",
        tints: ["#EFF6FF", "#BFDBFE", "#60A5FA", "#2563EB", "#1E3A8A"],
      },
      {
        name: "Deep Space",
        hex: "#060913",
        role: "Auditorium backdrop base & celestial depth",
        tints: ["#E2E8F0", "#94A3B8", "#334155", "#0F172A", "#060913"],
      },
      {
        name: "Launch Amber",
        hex: "#F59E0B",
        role: "Countdown highlights, CTA accents & spotlight moments",
        tints: ["#FFFBEB", "#FDE68A", "#FBBF24", "#F59E0B", "#B45309"],
      },
      {
        name: "Starlight White",
        hex: "#F8FAFC",
        role: "High-distance typographic readability on stage",
        tints: ["#FFFFFF", "#F8FAFC", "#E2E8F0", "#CBD5E1", "#94A3B8"],
      },
    ],
    typePrimaryName: "Geometric Display Sans",
    typeSecondaryName: "Clean Technical Grotesk",
    outcomes: [
      {
        metric: "3,000+",
        label: "Participants & Attendees",
        detail:
          "Anchored the main stage backdrop and nationwide digital recruitment campaign.",
      },
      {
        metric: "Large-Format",
        label: "Auditorium Print Precision",
        detail:
          "Color-calibrated wide-format artwork engineered for stage photography and lighting.",
      },
      {
        metric: "Multi-Track",
        label: "Unified Campaign Rollout",
        detail:
          "Maintained consistent visual momentum from launch day through hackathon finale.",
      },
    ],
    finaleQuote: "When the stage looks ambitious, builders aim higher.",
  },
  "project-event-kcd2024": {
    accentHex: "#326CE5",
    client: "CNCF Kubernetes Community Days Dhaka 2024",
    role: "Lead Event Designer",
    deliverables: [
      "Conference Key Visual & Banner",
      "35+ Speaker & Panel Cards",
      "Platinum & Gold Sponsor Suite",
      "Sold-Out, Venue & Workshop Collateral",
    ],
    contextHeadline: "Scaling a flagship developer conference takes",
    contextEmphasis: "a system that moves fast.",
    contextBody:
      "Kubernetes Community Days Dhaka 2024 required an end-to-end visual engine covering keynote speakers, panel discussions, multi-tier sponsors, workshops, countdowns, cultural greetings, and sold-out announcements—all keeping unmistakable CNCF polish across 36+ deliverables.",
    fourPillars: [
      "Modular speaker grid",
      "Tiered sponsor clarity",
      "Cultural resonance",
      "High-velocity rollout",
    ],
    palette: [
      {
        name: "K8s Cobalt",
        hex: "#326CE5",
        role: "Core CNCF identity & primary graphic anchors",
        tints: ["#EFF6FF", "#BFDBFE", "#60A5FA", "#326CE5", "#1E3A8A"],
      },
      {
        name: "Container Dark",
        hex: "#0B1120",
        role: "High-contrast backgrounds for technical photography",
        tints: ["#E2E8F0", "#94A3B8", "#475569", "#1E293B", "#0B1120"],
      },
      {
        name: "Dhaka Teal",
        hex: "#14B8A6",
        role: "Workshop tracks & regional energy accents",
        tints: ["#F0FDFA", "#99F6E4", "#2DD4BF", "#14B8A6", "#115E59"],
      },
      {
        name: "Cloud White",
        hex: "#F8FAFC",
        role: "Clean type hierarchy & partner logo safe zones",
        tints: ["#FFFFFF", "#F8FAFC", "#E2E8F0", "#CBD5E1", "#94A3B8"],
      },
    ],
    typePrimaryName: "Modern Geometric Sans",
    typeSecondaryName: "Inter Regular & Medium",
    outcomes: [
      {
        metric: "36+ Assets",
        label: "Full-Cycle Event Rollout",
        detail:
          "Delivered banners, keynotes, panels, sponsor tiers, workshops, and sold-out alerts.",
      },
      {
        metric: "Sold Out",
        label: "Community Demand",
        detail:
          "High-impact countdown and speaker visuals helped drive full auditorium capacity.",
      },
      {
        metric: "CNCF Ready",
        label: "Global Brand Alignment",
        detail:
          "Balanced international CNCF guidelines with Dhaka's vibrant developer culture.",
      },
    ],
    finaleQuote: "Systems make massive community moments feel effortless.",
  },
  "project-social-bucc": {
    accentHex: "#2563EB",
    client: "BRAC University Computer Club (BUCC)",
    role: "Director of Creative (100+ Team)",
    deliverables: [
      "Official Club Brand Cover",
      "Recruitment & Club Fair Campaigns",
      "Convolution Fest Visual Series",
      "Seminars, Workshops & Cultural Tributes",
    ],
    contextHeadline: "Leading a 100+ member creative wing meant turning every campus moment into",
    contextEmphasis: "one cohesive voice.",
    contextBody:
      "As Director of Creative at BRAC University Computer Club (2024–2026), I directed visual campaigns across recruitment seasons, club fairs, Convolution tech fest, technical seminars, esports tournaments, and national cultural tributes—reaching over 1,000+ students per program.",
    fourPillars: [
      "Student-first energy",
      "Creative direction",
      "Campaign versatility",
      "Cultural craftsmanship",
    ],
    palette: [
      {
        name: "BUCC Royal",
        hex: "#2563EB",
        role: "Club identity, recruitment drives & seminar headers",
        tints: ["#EFF6FF", "#BFDBFE", "#60A5FA", "#2563EB", "#1E3A8A"],
      },
      {
        name: "Tech Charcoal",
        hex: "#111827",
        role: "Esports, hackathons & bold editorial contrast",
        tints: ["#F3F4F6", "#D1D5DB", "#6B7280", "#374151", "#111827"],
      },
      {
        name: "Fest Crimson",
        hex: "#E11D48",
        role: "National tributes, deadlines & urgent callouts",
        tints: ["#FFF1F2", "#FECDD3", "#FB7185", "#E11D48", "#881337"],
      },
      {
        name: "Campus White",
        hex: "#F9FAFB",
        role: "Editorial clarity across dense seminar schedules",
        tints: ["#FFFFFF", "#F9FAFB", "#F3F4F6", "#E5E7EB", "#D1D5DB"],
      },
    ],
    typePrimaryName: "Bold Neo-Grotesk",
    typeSecondaryName: "Clean Editorial Sans",
    outcomes: [
      {
        metric: "46+ Visuals",
        label: "Multi-Term Campaign Archive",
        detail:
          "Spanning 6 distinct tracks from recruitment to Convolution fest and national tributes.",
      },
      {
        metric: "100+ Team",
        label: "Creative Leadership",
        detail:
          "Mentored junior designers and established consistent visual QA across BUCC.",
      },
      {
        metric: "1,000+",
        label: "Event Attendance",
        detail:
          "Visual storytelling supported flagship campus seminars, workshops, and fairs.",
      },
    ],
    finaleQuote: "Great creative direction multiplies an entire team's voice.",
  },
};

function buildCategoryDefaults(project: PortfolioProject): CustomMeta {
  if (project.category === "uiux") {
    return {
      accentHex: "#3CBE69",
      client: project.title.split(" - ")[0],
      role: "UI/UX & Product Designer",
      deliverables: [
        "Responsive Web Architecture",
        "Visual Hierarchy & Wireframes",
        "Interactive Component System",
        "High-Fidelity Figma Handoff",
      ],
      contextHeadline: "Turning product ambition into an interface that feels",
      contextEmphasis: "effortless from the first scroll.",
      contextBody: `${project.intro.replace(/\n/g, " ")} Every section was structured around clear user intent, disciplined whitespace, and conversion-focused hierarchy so visitors immediately understand the value and next action.`,
      fourPillars: [
        "Clarity first",
        "Conversion flow",
        "Responsive precision",
        "Developer-ready specs",
      ],
      palette: [
        {
          name: "Primary Accent",
          hex: "#3CBE69",
          role: "Calls to action, active highlights & interactive cues",
          tints: ["#EBF8F0", "#B5E7C7", "#6CD190", "#3CBE69", "#1E743D"],
        },
        {
          name: "Deep Ink",
          hex: "#0D0D0D",
          role: "Display headlines, primary copy & navigation anchors",
          tints: ["#EBEBEB", "#B5B5B5", "#6E6E6E", "#2E2E2E", "#0D0D0D"],
        },
        {
          name: "Editorial Surface",
          hex: "#FCFCFC",
          role: "Primary canvas, cards & structural whitespace",
          tints: ["#FFFFFF", "#FCFCFC", "#F3F4F6", "#E5E7EB", "#D1D5DB"],
        },
        {
          name: "Muted Neutral",
          hex: "#6B7280",
          role: "Supporting body text, labels & subtle hairlines",
          tints: ["#F9FAFB", "#E5E7EB", "#9CA3AF", "#6B7280", "#374151"],
        },
      ],
      typePrimaryName: "FK Grotesk Display",
      typeSecondaryName: "Inter / Clean UI Sans",
      outcomes: [
        {
          metric: `${project.imageCount} ${project.imageCount === 1 ? "View" : "Views"}`,
          label: "Complete Interface Delivery",
          detail:
            "End-to-end visual system crafted from hero conversion through structured product sections.",
        },
        {
          metric: "12-Col",
          label: "Responsive Grid Discipline",
          detail:
            "Engineered for seamless adaptation across wide desktop monitors and mobile viewports.",
        },
        {
          metric: project.tools.join(" · "),
          label: "Production Tooling",
          detail:
            "Organized layers, reusable auto-layout components, and clean developer handoff.",
        },
      ],
      finaleQuote: "Clarity is the highest form of conversion.",
    };
  }

  if (project.category === "event") {
    return {
      accentHex: "#0EA5E9",
      client: project.title,
      role: "Event Brand & Visual Designer",
      deliverables: [
        "Key Visual & Conference Banner",
        "Speaker & Panel System",
        "Sponsor & Partner Collateral",
        "Social & Stage Assets",
      ],
      contextHeadline: "Unifying speakers, sponsors, and attendees under",
      contextEmphasis: "one unmistakable event identity.",
      contextBody: `${project.intro.replace(/\n/g, " ")} Every deliverable—from wide stage banners to square speaker cards—shares one disciplined grid and typographic cadence so the entire conference feels cohesive online and on-site.`,
      fourPillars: [
        "Stage legibility",
        "Modular templates",
        "Community energy",
        "Print & digital parity",
      ],
      palette: [
        {
          name: "Conference Accent",
          hex: "#0EA5E9",
          role: "Key visual energy, speaker highlights & badges",
          tints: ["#F0F9FF", "#BAE6FD", "#38BDF8", "#0EA5E9", "#0369A1"],
        },
        {
          name: "Stage Obsidian",
          hex: "#0D0D0D",
          role: "Auditorium projection contrast & backdrop ground",
          tints: ["#EBEBEB", "#B5B5B5", "#6E6E6E", "#262626", "#0D0D0D"],
        },
        {
          name: "Highlight Gold",
          hex: "#F59E0B",
          role: "Sponsor tiers, keynote callouts & countdown emphasis",
          tints: ["#FFFBEB", "#FDE68A", "#FBBF24", "#F59E0B", "#B45309"],
        },
        {
          name: "Light Canvas",
          hex: "#F8FAFC",
          role: "Clean schedule tables & partner logo clarity",
          tints: ["#FFFFFF", "#F8FAFC", "#E2E8F0", "#CBD5E1", "#94A3B8"],
        },
      ],
      typePrimaryName: "Bold Geometric Display",
      typeSecondaryName: "Grotesk UI & Metadata",
      outcomes: [
        {
          metric: `${project.imageCount} Assets`,
          label: "Complete Event Suite",
          detail:
            "Consistent visual rollout spanning banners, speaker announcements, and live schedules.",
        },
        {
          metric: project.year,
          label: "Flagship Edition",
          detail:
            "Built to scale cleanly across auditorium LED walls, print collateral, and social feeds.",
        },
        {
          metric: "100%",
          label: "Template Consistency",
          detail:
            "Modular grid layout enabled rapid speaker and sponsor turnarounds under tight timelines.",
        },
      ],
      finaleQuote: "An unforgettable event begins before the doors even open.",
    };
  }

  return {
    accentHex: "#F97316",
    client: project.title,
    role: "Visual & Campaign Designer",
    deliverables: [
      "Campaign Key Visuals",
      "Social Media Grid & Series",
      "Event & Speaker Posters",
      "Brand & Print Mockups",
    ],
    contextHeadline: "Stopping the scroll requires more than graphics—it takes",
    contextEmphasis: "a recognizable visual rhythm.",
    contextBody: `${project.intro.replace(/\n/g, " ")} Each asset in this series was built with strong focal hierarchy, intentional typography, and repeatable brand cues so every post strengthens recognition across the entire campaign.`,
    fourPillars: [
      "Scroll-stopping hierarchy",
      "Series cohesion",
      "Expressive typography",
      "Audience engagement",
    ],
    palette: [
      {
        name: "Campaign Accent",
        hex: "#F97316",
        role: "Headline hooks, event dates & focal callouts",
        tints: ["#FFF7ED", "#FED7AA", "#FB923C", "#F97316", "#9A3412"],
      },
      {
        name: "Editorial Dark",
        hex: "#111111",
        role: "High-contrast poster framing & bold typography",
        tints: ["#EBEBEB", "#B3B3B3", "#6B6B6B", "#2B2B2B", "#111111"],
      },
      {
        name: "Paper Light",
        hex: "#FAFAFA",
        role: "Breathing space, stationery & balanced compositions",
        tints: ["#FFFFFF", "#FAFAFA", "#F1F2F3", "#E4E4E7", "#D4D4D8"],
      },
      {
        name: "Signal Indigo",
        hex: "#4F46E5",
        role: "Secondary accents, badges & speaker highlights",
        tints: ["#EEF2FF", "#C7D2FE", "#818CF8", "#4F46E5", "#312E81"],
      },
    ],
    typePrimaryName: "High-Impact Display Sans",
    typeSecondaryName: "Clean Editorial Body",
    outcomes: [
      {
        metric: `${project.imageCount} Pieces`,
        label: "Campaign Deliverables",
        detail:
          "Cohesive multi-format graphics tailored for square feeds, covers, and event stages.",
      },
      {
        metric: project.year,
        label: "Campaign Run",
        detail:
          "Crafted end-to-end visual direction across announcements, countdowns, and highlights.",
      },
      {
        metric: project.tools.join(" · "),
        label: "Creative Pipeline",
        detail:
          "Combined vector precision, photo manipulation, and reusable layout grids.",
      },
    ],
    finaleQuote: "Consistency turns individual posts into an unmistakable brand.",
  };
}

export function getProjectSlug(projectId: string): string {
  return SLUG_MAP[projectId] ?? projectId.replace(/^project-[a-z]+-/, "");
}

export function getCaseStudyBySlug(
  slug: string
): { project: PortfolioProject; breakdown: CaseStudyBreakdown } | null {
  const project = PORTFOLIO_PROJECTS.find(
    (p) => getProjectSlug(p.id) === slug
  );
  if (!project) return null;

  const meta = CUSTOM_OVERRIDES[project.id] ?? buildCategoryDefaults(project);
  const isUi = project.category === "uiux";

  const breakdown: CaseStudyBreakdown = {
    slug,
    projectId: project.id,
    accentHex: meta.accentHex,
    kicker: `${project.categoryLabel} · ${project.year}`,
    client: meta.client,
    role: meta.role,
    timeline: project.year,
    deliverables: meta.deliverables,
    contextHeadline: meta.contextHeadline,
    contextEmphasis: meta.contextEmphasis,
    contextBody: meta.contextBody,
    fourPillars: meta.fourPillars,
    anatomyHeadline: isUi
      ? "Every screen starts on a"
      : "Every visual locks to a",
    anatomyEmphasis: isUi ? "disciplined grid." : "repeatable system.",
    anatomyBody: isUi
      ? "Before styling components, layout proportions, spacing rhythm, and interactive hierarchy were locked onto a clean 12-column responsive architecture so every section breathes naturally across desktop and mobile."
      : "Whether printed as an auditorium backdrop or viewed on a 6-inch phone feed, every headline, logo safe-zone, and visual anchor shares one consistent proportion rule so the identity never breaks under deadline pressure.",
    anatomySpecs: [
      {
        label: "Primary Discipline",
        value: project.categoryLabel,
      },
      {
        label: "Grid Architecture",
        value: isUi ? "12-Col Fluid · 8px Base" : "Modular Aspect Ratio System",
      },
      {
        label: "Total Visual Assets",
        value: `${project.imageCount} Curated ${project.imageCount === 1 ? "Deliverable" : "Deliverables"}`,
      },
      {
        label: "Core Tooling",
        value: project.tools.join(", "),
      },
    ],
    paletteHeadline: "Color built for clarity, contrast, and",
    paletteEmphasis: "instant recognition.",
    paletteBody:
      "Each color plays a strict functional role—from high-contrast ink and clean canvas grounds to a single purposeful accent—with a full 5-step tint ruler so surfaces, borders, and highlights stay harmonious.",
    palette: meta.palette,
    typeHeadline: "Hierarchy that reads fast at",
    typeEmphasis: "every scale.",
    typeBody:
      "Tight display tracking commands immediate attention in hero frames and posters, while relaxed body proportions keep longer descriptions and metadata effortless to scan.",
    typePrimaryName: meta.typePrimaryName,
    typeSecondaryName: meta.typeSecondaryName,
    typeSamples: [
      {
        label: "Display Headline",
        sample: project.title,
        spec: "Tracking -0.05em · Leading 1.02",
      },
      {
        label: "Section Sub-Headline",
        sample: `${meta.contextHeadline} ${meta.contextEmphasis}`,
        spec: "Tracking -0.03em · Leading 1.18",
      },
      {
        label: "Editorial Body Copy",
        sample: project.intro.split("\n")[0] ?? project.intro,
        spec: "Tracking -0.01em · Leading 1.45",
      },
      {
        label: "UI Label & Metadata",
        sample: `${project.categoryLabel.toUpperCase()} · ${project.year} · ${project.tools.join(" / ").toUpperCase()}`,
        spec: "Tracking +0.08em · Uppercase",
      },
    ],
    rulesHeadline: "Guardrails that keep the system",
    rulesEmphasis: "sharp at scale.",
    rulesBody:
      "Knowing what to protect—and what to avoid—keeps the work consistent long after handoff. Every decision followed clear visual guardrails.",
    dos: isUi
      ? [
          "Maintain generous breathing room around primary conversion CTAs and tables.",
          "Use tabular numerals and consistent spacing tokens across metrics and dashboards.",
          "Preserve WCAG AA contrast ratios on both light editorial canvases and dark surfaces.",
          "Reuse tokenized button, card, and input states across every module.",
        ]
      : [
          "Keep partner and event marks aligned along consistent corner safe-zones.",
          "Anchor every composition with a single unmistakable typographic focal point.",
          "Adapt contrast treatments cleanly between dark stage screens and bright feeds.",
          "Use modular grid templates to maintain speed without sacrificing polish.",
        ],
    donts: isUi
      ? [
          "Don't stack competing primary accents in the same viewport fold.",
          "Don't break the 8px spacing rhythm or overcrowd card metadata rows.",
          "Don't stretch aspect ratios or crop interface previews without focal framing.",
          "Don't ship unverified states—always design hover, focus, and empty states.",
        ]
      : [
          "Don't place low-contrast typography directly over busy photography without a scrim.",
          "Don't distort, outline, or rotate primary identity marks or sponsor logos.",
          "Don't mix unrelated display fonts across the same campaign rollout.",
          "Don't sacrifice legibility at mobile feed size for decorative clutter.",
        ],
    outcomes: meta.outcomes,
    finaleQuote: meta.finaleQuote,
    finaleHeadline: `Want a ${project.categoryLabel.toLowerCase()} system built with this level of craft?`,
  };

  return { project, breakdown };
}

export function getAllCaseStudySlugs(): string[] {
  return PORTFOLIO_PROJECTS.map((p) => getProjectSlug(p.id));
}
