import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BRAND } from "./brand";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${BRAND.domain}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${BRAND.full} — AI software studio`,
  description:
    `${BRAND.full} is an AI software studio. We design and ship Claude-powered agents, automations and web apps for startups and small businesses.`,
  openGraph: {
    title: `${BRAND.full} — AI software studio`,
    description:
      "Claude-powered agents, automations and web apps, shipped fast by a small senior team.",
    url: SITE_URL,
    siteName: BRAND.full,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${BRAND.full} — AI software studio` },
  icons: { apple: "/icon" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
