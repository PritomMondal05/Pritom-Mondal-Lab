import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { SiteFooter } from "@/components/portfolio/SiteFooter";

export const metadata: Metadata = {
  title: "Pritom Mondal | UI/UX & Product Designer",
  description:
    "Pritom Mondal is a UI/UX Designer, Web Developer, and HCI Researcher based in Dhaka, Bangladesh, and Founder of PGXR Studio.",
  icons: {
    icon: "/sites/pritom/navicon.png",
    shortcut: "/sites/pritom/navicon.png",
    apple: "/sites/pritom/navicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-[#111111] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-white focus:text-[#111111] focus:rounded-lg focus:shadow-lg"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
