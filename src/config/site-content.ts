/**
 * STARION — Centralized brand, positioning & content.
 * All copy, routes and media references live here so the
 * experience can be re-skinned without touching components.
 */

export const BRAND = {
  name: "STARION",
  tagline: "Autonomous Revenue Infrastructure",
  description: "Private AI revenue infrastructure for high-leverage businesses.",
  inquiryEmail: "station@starion.site",
  copyright: `© ${new Date().getFullYear()} Starion AI. All rights reserved.`,
} as const;

export const NAV_LINKS = [
  { label: "Architecture", href: "#architecture" },
  { label: "The 4 Systems", href: "#systems" },
  { label: "Submit Your Details", href: "#eligibility" },
] as const;

export const NAV_CTA = {
  label: "Submit Your Details",
  href: "#eligibility",
} as const;

export const HERO = {
  eyebrow: "AUTONOMOUS AI REVENUE INFRASTRUCTURE",
  headline: "Autonomous Revenue Systems for Selected Partners.",
  subheadline:
    "We engineer private AI infrastructure for high-leverage businesses. Deploy custom-engineered AI reception, outbound acquisition, cart recovery, and workflow automation for free.",
  primaryCta: { label: "Submit Your Details", href: "#eligibility" },
  secondaryCta: { label: "Explore the 4 Systems", href: "#systems" },
  splineSceneUrl: "https://prod.spline.design/Rrkb54v46f08XJBY/scene.splinecode",
} as const;

export interface StarionSystem {
  id: string;
  name: string;
  tagline: string;
  tag: string;
  description: string;
  details: string;
  builtFor: string;
  image: string;
}

export const SYSTEMS: StarionSystem[] = [
  {
    id: "starbot",
    name: "StarBot",
    tagline: "Answer & Book",
    tag: "FRONT DOOR",
    description: "Never miss an inquiry or high-intent call.",
    details:
      "Unifies 24/7 AI voice/chat reception with self-serve calendar booking, automated reminders, and no-show elimination.",
    builtFor: "Clinics and premier service businesses",
    image: "/images/feature-1.webp",
  },
  {
    id: "starpipeline",
    name: "StarPipeline",
    tagline: "Find & Contact",
    tag: "ACQUISITION",
    description: "Predictable outbound demand on autopilot.",
    details:
      "Combines autonomous AI SDR prospecting, hyper-targeted lead intelligence, and AI-driven Meta/Google acquisition campaigns.",
    builtFor: "B2B firms, agencies, and high-ticket sales teams",
    image: "/images/feature-2.webp",
  },
  {
    id: "starflow",
    name: "StarFlow",
    tagline: "Nurture & Automate",
    tag: "RETENTION",
    description: "Zero leads left cold in your pipeline.",
    details:
      "Connects forms, CRM, and multi-channel email sequences (welcome, recovery, and re-engagement flows) into self-running revenue loops.",
    builtFor: "E-commerce and list-driven brands",
    image: "/images/feature-3.webp",
  },
  {
    id: "core",
    name: "Starion Core",
    tagline: "Unified Revenue System",
    tag: "FULL INFRASTRUCTURE",
    description:
      "One cohesive intelligence layer replacing disconnected tools.",
    details:
      "Consolidates StarBot, StarPipeline, and StarFlow into a single custom CRM, booking, and autonomous follow-up engine.",
    builtFor: "Market leaders ready to scale",
    image: "/images/feature-4.webp",
  },
];

export const VIDEO_SHOWCASE = {
  eyebrow: "SELECTION & DEPLOYMENT",
  headline: "Engineered Behind Closed Doors.",
  subtext:
    "Each quarter we select a capped cohort of partners and deploy custom, private infrastructure around their exact revenue engine. Everything you see here was built inside that closed process — designed for a chosen few, never for the crowd.",
  src: "/videos/hero-ambient.mp4",
} as const;

export const ELIGIBILITY = {
  eyebrow: "ELIGIBILITY PROTOCOL",
  headline: "Partners Are Selected. Not Sold To.",
  subtext:
    "Instant autonomous provisioning. Tell us how your business earns and where it leaks — we will privately assess fit. No public pricing. No sales theater.",
  note: "Your dossier is reviewed privately by the Starion team. Submission does not guarantee selection.",
} as const;