import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pritom Mondal — UI/UX Designer, Web Developer & HCI Researcher",
  description:
    "Portfolio of Pritom Mondal — UI/UX & Visual Designer, Web Developer, and HCI Researcher based in Dhaka, Bangladesh. Founder of PGXR Studio.",
  icons: {
    icon: "/sites/pritom/pritom-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body data-theme="dark" className="min-h-full overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
