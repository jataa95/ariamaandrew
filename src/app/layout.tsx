import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sofia-sans-extra-condensed";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Okeoghene Ariama, painter",
  description:
    "Paintings by Okeoghene Ariama, Lagos, Nigeria. Figures in acrylic on flat, saturated grounds, each marked by a single white line.",
};

export const viewport: Viewport = { themeColor: "#0f00a8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
