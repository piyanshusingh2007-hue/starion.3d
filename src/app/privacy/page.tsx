import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Starion AI (starion.site) — how we protect visitor enquiries, eligibility dossiers, and client autonomous revenue infrastructure.",
  alternates: { canonical: "https://www.starion.site" },
};

const SECTIONS = [
  {
    num: "01",
    title: "Who We Are",
    body: [
      "Starion AI (“we”, “us”, “our”) operates at starion.site. Primary contact: station@starion.site or +91 9990688580.",
      "For visitors to starion.site and prospective partners submitting an eligibility dossier, Starion AI acts as the data controller. When we engineer and deploy autonomous revenue infrastructure—such as StarBot, StarPipeline, StarFlow, or Starion Core—for a selected partner, our partner remains the data controller of their end-customers’ records while Starion AI operates strictly as a technical architecture partner to eliminate revenue leakage and compound operational efficiency.",
    ],
  },
  {
    num: "02",
    title: "Data We Collect",
    body: [
      "Partner Eligibility Submissions: When you submit your details through our private eligibility portal or contact us directly, we collect your name, company website, work email address, and any operational context you voluntarily share.",
      "Partner Infrastructure Systems: Custom systems deployed for selected partners process only the information end-users voluntarily provide during voice, chat, booking, or lifecycle interactions (such as name, contact details, and scheduling preferences). We never design our systems to solicit payment card numbers, government national IDs, or sensitive medical records.",
      "Website & Technical Telemetry: starion.site uses zero advertising trackers or cross-site behavioral cookies. Our cloud hosting provider (Vercel), form relay processor (Web3Forms), and essential font/3D rendering libraries (Google Fonts and Spline) may process standard technical request metadata such as your IP address and browser user agent strictly to deliver the site securely.",
    ],
  },
  {
    num: "03",
    title: "Lawful Bases & Purpose of Processing",
    body: [
      "Legitimate Interests: Evaluating partner eligibility, responding to direct executive enquiries, maintaining platform security, and preventing automated abuse.",
      "Contractual Necessity: Architecting, deploying, and maintaining bespoke autonomous revenue infrastructure under a signed partner agreement.",
      "Consent: Initiating follow-up communications when you explicitly submit your details for review. You may withdraw consent at any time.",
    ],
  },
  {
    num: "04",
    title: "Sharing & International Transfers",
    body: [
      "We never sell, rent, or trade personal data. Information is shared exclusively with vetted infrastructure sub-processors required to operate our website and deliver partner systems (including cloud hosting, secure email delivery, form routing, and workflow orchestration platforms) under strict confidentiality and data-protection obligations.",
      "Because our engineering operations are based in India, data may be processed outside the UK or European Economic Area. Where applicable, we rely on recognized contractual safeguards and strict access controls.",
    ],
  },
  {
    num: "05",
    title: "Data Retention",
    body: [
      "Eligibility submissions and enquiry records are retained only for as long as required to complete our review and manage our prospective partnership, after which they are securely deleted or anonymized. Data processed within deployed partner architectures is governed by the retention schedule defined in each partner’s master agreement.",
    ],
  },
  {
    num: "06",
    title: "Your Privacy Rights",
    body: [
      "Depending on your jurisdiction—including under India’s Digital Personal Data Protection (DPDP) Act, UK GDPR, and EU GDPR—you have the right to request access to, correction of, or deletion of your personal data, as well as the right to restrict or object to processing and withdraw consent. Residents in the UK also retain the right to lodge a complaint with the Information Commissioner’s Office (ico.org.uk).",
    ],
  },
  {
    num: "07",
    title: "Contact Us",
    body: [
      "For any privacy enquiries or to exercise your data rights, contact our team directly at station@starion.site or +91 9990688580.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="relative min-h-screen bg-[#050507] text-[#F5F5F7] px-6 md:px-12 py-24">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" /> Return to Starion
          </Link>
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.26em] uppercase text-cyan-300">
            <ShieldCheck className="w-3.5 h-3.5" /> LEGAL & GOVERNANCE
          </span>
        </div>

        <header className="space-y-4 border-b border-white/[0.08] pb-10">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500">
            LAST UPDATED: DECEMBER 2026 · APPLIES TO STARION.SITE
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-light">
            How Starion AI protects prospective partner submissions, website visitors, and deployed autonomous revenue infrastructure.
          </p>
        </header>

        <div className="space-y-10">
          {SECTIONS.map((sec) => (
            <section key={sec.num} className="space-y-3 border-b border-white/[0.06] pb-8">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-cyan-400">{sec.num} //</span>
                <h2 className="text-xl md:text-2xl font-light text-white">{sec.title}</h2>
              </div>
              <div className="space-y-3 pl-0 md:pl-9">
                {sec.body.map((para, i) => (
                  <p key={i} className="text-sm md:text-base text-zinc-300 leading-relaxed font-light">
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <span>STARION AI · PRIVATE PARTNER INFRASTRUCTURE</span>
          <a href="mailto:station@starion.site" className="text-cyan-300 hover:underline">
            station@starion.site
          </a>
        </footer>
      </div>
    </main>
  );
}
