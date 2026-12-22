import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ariamaandrew.vercel.app"),
  title: "Okeoghene Ariama, painter",
  description:
    "Paintings by Okeoghene Ariama, Lagos, Nigeria. Figures in acrylic on flat, saturated grounds, each marked by a single white line.",
};

export const viewport: Viewport = { themeColor: "#120d18" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
