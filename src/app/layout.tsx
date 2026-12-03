import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.starion.site"),
  title: {
    default: "Starion AI — Private AI Revenue Infrastructure for Selected Partners",
    template: "%s | Starion AI",
  },
  description:
    "Starion AI engineers bespoke autonomous revenue infrastructure—StarBot, StarPipeline, StarFlow, and Starion Core—for vetted high-leverage organizations.",
  keywords: [
    "Starion AI",
    "AI revenue infrastructure",
    "AI voice receptionist",
    "autonomous AI SDR",
    "custom workflow automation",
    "StarBot",
    "StarPipeline",
    "StarFlow",
    "Starion Core",
  ],
  alternates: { canonical: "https://www.starion.site" },
  icons: {
    icon: "/opengraph-image",
    apple: "/opengraph-image",
  },
  openGraph: {
    type: "website",
    url: "https://www.starion.site",
    siteName: "Starion AI",
    title: "Starion AI — Autonomous Revenue Systems for Selected Partners",
    description:
      "Invitation-only AI infrastructure replacing fragmented tools with StarBot, StarPipeline, StarFlow, and Starion Core.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Starion AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Starion AI — Autonomous Revenue Systems",
    description: "Private AI revenue infrastructure for vetted partners.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.starion.site",
      name: "Starion AI",
      url: "https://www.starion.site",
      logo: "https://www.starion.site",
      email: "station@starion.site",
      description:
        "Invitation-only AI revenue infrastructure engineering firm specializing in autonomous reception, outbound acquisition, and custom workflow automation.",
    },
    {
      "@type": "Service",
      name: "Starion Consolidated AI Architectures",
      provider: { "@id": "https://www.starion.site" },
      serviceType: "Enterprise AI Revenue Infrastructure",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Starion Systems",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "StarBot — Answer & Book", description: "24/7 AI voice and web reception with direct calendar synchronization and automated no-show protection." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "StarPipeline — Find & Contact", description: "Autonomous AI SDR prospecting, lead intelligence, and AI-managed acquisition campaigns." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "StarFlow — Nurture & Automate", description: "End-to-end workflow orchestration, custom workflow automations, and behavior-triggered lifecycle sequences." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Starion Core — Unified Revenue System", description: "Full-stack consolidation of StarBot, StarPipeline, and StarFlow inside one bespoke CRM and data backbone." } },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does Starion AI build?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Starion AI engineers four private autonomous revenue architectures—StarBot (24/7 AI voice and chat reception), StarPipeline (autonomous AI SDR and outbound acquisition), StarFlow (custom workflow automation and lifecycle retention), and Starion Core (unified CRM and revenue backbone).",
          },
        },
        {
          "@type": "Question",
          name: "How do companies work with Starion AI?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Starion AI operates on a selective partner cohort model with no public pricing. Prospective partners submit their name, website, and work email for private operational eligibility review.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://spline.design" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://spline.design" />
        <link rel="preconnect" href="https://threejs.org" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://threejs.org" />
      </head>
      <body className={`${inter.className} bg-[#050507] text-[#F5F5F7] antialiased selection:bg-cyan-400 selection:text-black`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
              <Analytics />
      </body>
    </html>
  );
}