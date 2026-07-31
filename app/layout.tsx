import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONYX DETAIL — Automotive Surface Atelier",
  description:
    "A cinematic premium auto detailing concept focused on precision, preservation, and finish.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
