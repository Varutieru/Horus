import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HORUS: Don't guess. Detect.",
  description:
    "Horus scans images, video and audio on any page you approve, cross-validates the result across specialist models, and lets a global community report and vote on AI-generated content.",
  icons: { icon: "/brand/horus-mark.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
