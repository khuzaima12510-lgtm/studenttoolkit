import type { Metadata } from "next";
import Link from "next/link";
import {
  Calculator,
  FileText,
  Award,
  FileCheck,
  Percent,
  FileDigit,
  Target,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import AdSlot from "@/components/AdSlot";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Free GPA Calculator, Cover Page Generator & Resume Builder",
  description:
    "Stateless academic utility suite for university students in Pakistan. Calculate GPA/CGPA, generate professional cover pages, compile resume CVs, and check assignment formatting. Zero data retention.",
  alternates: { canonical: "/" },
};

const tools = [
  {
    href: "/tools/cgpa-calculator",
    icon: Calculator,
    title: "CGPA & GPA Calculator",
    desc: "Grading scales for NUST, FAST-NU, COMSATS, PU, and NFC-IET, with dynamic semester tracking.",
  },
  {
    href: "/tools/cover-page-generator",
    icon: FileText,
    title: "Cover Page Generator",
    desc: "University-matched title pages — roll numbers, supervisors, dates. Export to PDF or Word.",
  },
  {
    href: "/tools/resume-builder",
    icon: Award,
    title: "Resume Builder",
    desc: "A step-by-step builder made for fresh graduates, with room for projects, GPA, and internships.",
  },
  {
    href: "/tools/assignment-checker",
    icon: FileCheck,
    title: "Format Checker",
    desc: "Drop in a .docx draft and get an instant font, margin, and word-count compliance scan.",
  },
  {
    href: "/tools/percentage-gpa-converter",
    icon: Percent,
    title: "Percentage ↔ GPA",
    desc: "Convert a marks percentage to a 4.0-scale GPA, or the reverse, in one step.",
  },
  {
    href: "/tools/word-page-count-estimator",
    icon: FileDigit,
    title: "Word & Page Count",
    desc: "How many pages is 3000 words? Estimate length from font, size, and spacing.",
  },
  {
    href: "/tools/grade-predictor",
    icon: Target,
    title: "Grade Predictor",
    desc: "See exactly what score you need on remaining assessments to hit your target grade.",
  },
] as const;

const faqs = [
  {
    question: "Do I need to create an account?",
    answer: "No. Every tool works immediately, with no sign-up, no login, and no email required.",
  },
  {
    question: "Do you store the files I upload?",
    answer:
      "No. Files and form data are processed entirely in server memory and discarded the moment a response is returned — nothing is written to disk or a database.",
  },
  {
    question: "Is this free?",
    answer:
      "Yes, fully free. The site is supported by ads and anonymous analytics rather than subscriptions.",
  },
  {
    question: "Which universities are supported by the CGPA Calculator?",
    answer:
      "NUST, FAST-NU, COMSATS, Punjab University, and NFC-IET grading scales are built in, with more added by request.",
  },
  {
    question: "Can I use the generated resume or cover page anywhere?",
    answer:
      "Yes — the exported PDF and Word files are yours to use, edit, and submit with no attribution required.",
  },
  {
    question: "Will the Format Checker guarantee my thesis is accepted?",
    answer:
      "It checks font, margin, and word-count compliance against common requirements, but it's a style aid — always confirm against your department's official thesis guidelines.",
  },
] as const;

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: tools.map((t, i) => ({
      "@type": "SoftwareApplication",
      position: i + 1,
      name: t.title,
      applicationCategory: "EducationApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      url: `https://studenttoolkit.pk${t.href}`,
    })),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="bg-mint">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-surface text-accent-dark border border-border-strong">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Nothing you upload is ever stored
          </span>

          <h1 className="mt-6 font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl md:text-6xl leading-[1.08]">
            Academic tools that respect
            <br />
            your time <span className="text-accent">and your privacy</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-body max-w-2xl mx-auto leading-relaxed">
            Calculate GPA, generate cover pages, build your resume, and check thesis formatting —
            free, in your browser, with no account and no file storage.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/tools/cgpa-calculator"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full text-sm font-semibold bg-accent-dark text-white hover:opacity-90 transition-opacity"
            >
              Open the CGPA Calculator <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/guides"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold bg-surface text-ink border border-border-strong hover:bg-white transition-colors"
            >
              Browse guides
            </Link>
          </div>

          <p className="mt-5 text-xs font-medium text-muted tracking-wide">
            No login &nbsp;·&nbsp; No file storage &nbsp;·&nbsp; Always free
          </p>
        </div>
      </section>

      {/* Tools grid */}
      <section className="bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12 max-w-xl mx-auto">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">Seven tools, one toolkit</h2>
            <p className="mt-3 text-body">Everything a student needs for grades, formatting, and job applications.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group rounded-2xl border border-border bg-surface hover:border-border-strong hover:bg-mint/30 transition-colors p-6 flex flex-col"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-accent-dark group-hover:bg-accent-dark group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display font-semibold text-ink">{tool.title}</h3>
                  <p className="mt-1.5 text-sm text-body leading-relaxed grow">{tool.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-dark">
                    Open tool <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSlot minHeight={100} className="mb-4" />
      </div>

      {/* Why stateless */}
      <section className="bg-cream border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-dark uppercase tracking-wide">
                <ShieldCheck className="h-4 w-4" /> How it works
              </span>
              <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-ink">
                Built to not need your data
              </h2>
              <p className="mt-4 text-body leading-relaxed">
                Most student tools ask for an account before you can do anything. We built this the
                other way — every calculation happens in your browser or in a server request that
                clears itself the instant it responds. There is no database of your files, grades,
                or personal details to leak, sell, or lose.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Accounts required", value: "0" },
                { label: "Files stored", value: "0" },
                { label: "Tools included", value: "7" },
                { label: "Cost to use", value: "Free" },
              ].map((stat) => (
                <div key={stat.label} className="bg-surface rounded-2xl border border-border p-5">
                  <p className="font-display font-extrabold text-3xl text-accent-dark">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">Common questions</h2>
            <p className="mt-3 text-body">
              Have something else in mind? <Link href="/guides" className="text-accent-dark font-semibold hover:underline">Browse our guides</Link>.
            </p>
          </div>
          <FaqAccordion items={faqs as unknown as { question: string; answer: string }[]} />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSlot minHeight={100} className="mb-16" />
      </div>
    </>
  );
}
