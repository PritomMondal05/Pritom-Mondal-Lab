import React from "react";

export type ToolLogoId =
  | "chatgpt"
  | "claude"
  | "gemini"
  | "antigravity"
  | "cursor"
  | "codex"
  | "higgsfield"
  | "weave"
  | "midjourney"
  | "runway"
  | "v0"
  | "figma"
  | "photoshop"
  | "illustrator"
  | "aftereffects"
  | "premiere"
  | "lightroom"
  | "blender"
  | "canva";

interface ToolItem {
  id: ToolLogoId;
  name: string;
  tag?: string;
}

export const AI_TOOLS: ToolItem[] = [
  { id: "chatgpt", name: "ChatGPT", tag: "Ideation & Strategy" },
  { id: "claude", name: "Claude", tag: "Reasoning & Code" },
  { id: "gemini", name: "Gemini", tag: "Multimodal AI" },
  { id: "antigravity", name: "Antigravity", tag: "Agentic Coding" },
  { id: "cursor", name: "Cursor", tag: "AI IDE" },
  { id: "codex", name: "Codex", tag: "Code Generation" },
  { id: "higgsfield", name: "Higgsfield", tag: "AI Video & Motion" },
  { id: "weave", name: "Figma Weave", tag: "Node AI Design" },
  { id: "midjourney", name: "Midjourney", tag: "Visual Exploration" },
  { id: "runway", name: "Runway", tag: "Generative Video" },
  { id: "v0", name: "v0", tag: "UI Prototyping" },
];

export const VISUAL_TOOLS: ToolItem[] = [
  { id: "figma", name: "Figma" },
  { id: "photoshop", name: "Photoshop" },
  { id: "illustrator", name: "Illustrator" },
  { id: "aftereffects", name: "After Effects" },
  { id: "premiere", name: "Premiere Pro" },
  { id: "lightroom", name: "Lightroom" },
  { id: "blender", name: "Blender" },
  { id: "canva", name: "Canva" },
];

function AdobeSquare({
  letters,
  bg,
  fg,
}: {
  letters: string;
  bg: string;
  fg: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill={bg} />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fill={fg}
        fontSize="11"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        {letters}
      </text>
    </svg>
  );
}

export function ToolLogo({ id }: { id: ToolLogoId }) {
  switch (id) {
    case "chatgpt":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.75a4.5 4.5 0 0 1 4.1 2.65A4.5 4.5 0 0 1 20.5 11a4.5 4.5 0 0 1-.85 5.25A4.5 4.5 0 0 1 15.5 21.2a4.5 4.5 0 0 1-7.4-.5A4.5 4.5 0 0 1 3.5 13a4.5 4.5 0 0 1 .85-5.25A4.5 4.5 0 0 1 12 2.75Z" />
          <path d="M12 8.2 15.3 10.1v3.8L12 15.8l-3.3-1.9v-3.8L12 8.2Z" />
        </svg>
      );

    case "claude":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <g stroke="#D97757" strokeWidth="2" strokeLinecap="round">
            <line x1="12" y1="3" x2="12" y2="21" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
            <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
          </g>
        </svg>
      );

    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="gem-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C12 8.2 15.8 12 22 12C15.8 12 12 15.8 12 22C12 15.8 8.2 12 2 12C8.2 12 12 8.2 12 2Z"
            fill="url(#gem-grad)"
          />
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="agy-grad" x1="3" y1="20" x2="21" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#34A853" />
              <stop offset="100%" stopColor="#EA4335" />
            </linearGradient>
          </defs>
          <path
            d="M5 19.5C7.6 12.2 10 4.5 12 4.5C14 4.5 16.4 12.2 19 19.5"
            stroke="url(#agy-grad)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M7.8 14.5C10.5 13 13.5 13 16.2 14.5"
            stroke="#111111"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "cursor":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z" fill="#111111" />
          <path d="M12 2.2 20.5 7 12 12 3.5 7 12 2.2Z" fill="#4B5563" />
          <path d="M12 12 20.5 7v10L12 21.8V12Z" fill="#262626" />
          <path d="M8.5 8.8 16.5 12l-4.2 1.3-1.5 4.2-2.3-8.7Z" fill="#ffffff" />
        </svg>
      );

    case "codex":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#111111" />
          <path
            d="M9 8.5 5.5 12 9 15.5M15 8.5 18.5 12 15 15.5M13.2 7.5l-2.4 9"
            stroke="#ffffff"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "higgsfield":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#0D0D0D" />
          <path
            d="M7 6.5v11M17 6.5v11M7 12h10"
            stroke="#D7FF3F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "weave":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#18181B" />
          <circle cx="7.5" cy="8.5" r="2" fill="#A855F7" />
          <circle cx="16.5" cy="8.5" r="2" fill="#38BDF8" />
          <circle cx="12" cy="16" r="2" fill="#34D399" />
          <path d="M9.2 9.4 12 14.2l2.8-4.8" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "midjourney":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 17.5c2.5-1.2 5.5-1.2 8 0 2.5 1.2 5.5 1.2 8 0" />
          <path d="M7 15.5c2-4.5 4.2-8.2 7-11 0 4.5 1.2 8.2 3.2 11" />
          <path d="M11 15.5c.8-3 2-5.5 3.6-7.6" />
        </svg>
      );

    case "runway":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#111111" />
          <path
            d="M8 17V7h5.2a3 3 0 0 1 0 6H8m5 0 3.5 4"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "v0":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect width="24" height="24" rx="5.5" fill="#111111" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            v0
          </text>
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" fill="#F24E1E" />
          <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" fill="#FF7262" />
          <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" fill="#A259FF" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
        </svg>
      );

    case "photoshop":
      return <AdobeSquare letters="Ps" bg="#001E36" fg="#31A8FF" />;

    case "illustrator":
      return <AdobeSquare letters="Ai" bg="#330000" fg="#FF9A00" />;

    case "aftereffects":
      return <AdobeSquare letters="Ae" bg="#00005B" fg="#9999FF" />;

    case "premiere":
      return <AdobeSquare letters="Pr" bg="#00005B" fg="#9999FF" />;

    case "lightroom":
      return <AdobeSquare letters="Lr" bg="#001E36" fg="#31A8FF" />;

    case "blender":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="13.5" cy="13.5" r="5.5" stroke="#E87D0D" strokeWidth="2.4" />
          <circle cx="13.5" cy="13.5" r="2.2" fill="#265787" />
          <path d="M10.5 9 5.5 6.5M9 12H4M9.5 15l-4 3" stroke="#E87D0D" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "canva":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="canva-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10.5" fill="url(#canva-grad)" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            C
          </text>
        </svg>
      );
  }
}

export function ToolChipGrid({ items }: { items: ToolItem[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tool) => (
        <div
          key={tool.id}
          title={tool.tag ? `${tool.name} · ${tool.tag}` : tool.name}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:border-[#111111] transition-colors"
        >
          <ToolLogo id={tool.id} />
          <span className="as-xs font-medium text-[#111111]">{tool.name}</span>
        </div>
      ))}
    </div>
  );
}
