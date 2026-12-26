import type { Metadata } from "next";
import React from "react";
import { WorkArchiveClient } from "@/components/portfolio/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Work | Pritom Mondal",
  description:
    "All 19 UI/UX, event branding, and social media projects designed by Pritom Mondal.",
};

export default function WorkPage() {
  return <WorkArchiveClient />;
}
