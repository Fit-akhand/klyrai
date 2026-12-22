import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BRAND } from "./brand";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${BRAND.domain}`;
const TITLE = `${BRAND.full}: ${BRAND.tagline} for Claude-powered agents & web apps`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#04040c", // colours the mobile browser bar to match the site
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${BRAND.full}` },
  description: BRAND.description,
  applicationName: BRAND.full,
  authors: [{ name: BRAND.founder }],
  creator: BRAND.founder,
  keywords: [
    BRAND.full,
    BRAND.alternateName,
    BRAND.domain,
    "AI software studio",
    "Claude API development",
    "AI agents development",
    "AI automation agency",
    "SaaS MVP development",
    "freelance AI developer India",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: TITLE,
    description: "Claude-powered agents, automations and web apps, shipped fast by a small senior team.",
    url: SITE_URL,
    siteName: BRAND.full,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: BRAND.description },
  icons: { apple: "/icon" },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel to the token Google Search Console gives you
  // (HTML-tag method). Not needed if you verify with a DNS TXT record instead.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

// Structured data so Google can understand who this site is for.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND.full,
      alternateName: BRAND.alternateName,
      url: SITE_URL,
      logo: `${SITE_URL}/icon`,
      email: BRAND.email,
      founder: { "@type": "Person", name: BRAND.founder },
      address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND.full,
      alternateName: [BRAND.alternateName, BRAND.domain],
      description: BRAND.description,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: BRAND.full,
      url: SITE_URL,
      description: BRAND.description,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      serviceType: [
        "AI agent development",
        "Claude API integration",
        "SaaS MVP development",
        "Workflow automation",
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          // "<" is escaped so the JSON can never close the script tag early
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
