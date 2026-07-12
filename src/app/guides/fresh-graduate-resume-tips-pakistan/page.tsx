import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Resume Tips for Fresh Graduates in the Pakistani Job Market",
  description:
    "How fresh graduates with limited work experience can build a resume that gets noticed by recruiters in Pakistan — structure, projects, and common mistakes to avoid.",
  alternates: { canonical: "/guides/fresh-graduate-resume-tips-pakistan" },
};

export default function GuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How long should a fresh graduate resume be?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "One page. Recruiters typically spend under a minute on a first pass, and a fresh graduate rarely has enough distinct experience to justify a second page.",
        },
      },
      {
        "@type": "Question",
        name: "What if I don't have any work experience?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Lead with academic projects, final year projects (FYP), internships (even short or unpaid ones), and relevant coursework. Structure them the same way you would a job — company/context, your role, and a measurable outcome.",
        },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mb-8 space-y-3">
        <span className="text-xs font-semibold text-accent-dark uppercase tracking-wide">Careers</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          Resume Tips for Fresh Graduates in the Pakistani Job Market
        </h1>
        <span className="flex items-center gap-1 text-xs text-muted">
          <Clock className="h-3.5 w-3.5" /> 8 min read
        </span>
      </div>

      <div className="prose prose-slate max-w-none space-y-6 text-ink leading-relaxed">
        <p>
          As a fresh graduate, you&apos;re competing against candidates with the same degree and
          often similar coursework — so the resume itself has to do more work to differentiate you.
          Here&apos;s what actually helps in the Pakistani job market, where recruiters commonly
          screen dozens of applications for a single entry-level role.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">Keep it to one page</h2>
        <p>
          This is the single most common mistake fresh graduates make. Recruiters typically spend
          under a minute on an initial pass — a dense, well-organized single page reads faster and
          signals better judgment than a padded two-pager. Cut anything that doesn&apos;t support
          your candidacy for the specific role.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">Lead with what you actually have</h2>
        <p>
          Without extensive work history, your strongest material is usually:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Final Year Project (FYP)</strong> — treat this like real professional experience.
            State the problem, your specific contribution, the tools/technologies used, and any
            measurable outcome (accuracy improved, cost reduced, users served, etc.).
          </li>
          <li>
            <strong>Internships</strong> — even short or unpaid ones count. Structure them like a job:
            company name, your role/title, dates, and 2–3 bullet points on what you did and its
            impact.
          </li>
          <li>
            <strong>Academic/personal projects</strong> — coding projects, research papers, design
            portfolios, competition entries. Include a link if it&apos;s hosted (GitHub, Behance,
            etc.).
          </li>
          <li>
            <strong>Relevant coursework</strong> — only list this if you have limited other content;
            otherwise it dilutes stronger sections.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-ink pt-4">Use outcomes, not just duties</h2>
        <p>
          &quot;Worked on the frontend of a web app&quot; describes a task. &quot;Built the frontend
          for a 3-person team project, reducing page load time by 40% through lazy loading&quot;
          describes an outcome — the second is far more compelling to a recruiter skimming quickly,
          because it&apos;s specific and shows initiative rather than just participation.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">Format for readability, not decoration</h2>
        <p>
          Recruiters in Pakistan frequently use Applicant Tracking Systems (ATS) that parse resumes
          as plain text before a human ever sees them. Overly designed templates with graphics,
          columns of icons, or unusual fonts can parse incorrectly and drop content. A clean,
          standard layout — clear section headers, consistent bullet points, a readable font like
          Calibri or Arial — performs more reliably than a visually elaborate one.
        </p>

        <div className="bg-mint border border-border rounded-xl p-6 my-8">
          <p className="text-sm text-ink mb-3">
            Our Resume Builder is designed around exactly this — clean, ATS-friendly templates built
            for fresh graduates, with dedicated sections for academic projects and CGPA.
          </p>
          <Link
            href="/tools/resume-builder"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark hover:text-ink"
          >
            Try the Resume Builder <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <AdSlot minHeight={100} className="my-8" />

        <h2 className="text-xl font-bold text-ink pt-4">Common mistakes to avoid</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Generic objective statements</strong> — &quot;Seeking a challenging role to utilize my skills&quot; says nothing. Either write a specific 1–2 line summary or skip it entirely.</li>
          <li><strong>Listing every course you&apos;ve ever taken</strong> — only include coursework directly relevant to the role you&apos;re applying for.</li>
          <li><strong>Unprofessional email addresses</strong> — use a simple firstname.lastname@ format, not a nickname from 2015.</li>
          <li><strong>Typos and inconsistent formatting</strong> — proofread carefully; inconsistency (mismatched date formats, uneven spacing) reads as carelessness.</li>
          <li><strong>Including a photo unless specifically requested</strong> — some regional norms differ, but many international and multinational employers in Pakistan prefer photo-free resumes to reduce unconscious bias in screening.</li>
        </ul>

        <p className="text-sm text-body pt-6 border-t border-border">
          Related: <Link href="/tools/cgpa-calculator" className="text-accent-dark hover:underline">CGPA Calculator</Link>
          {" · "}
          <Link href="/tools/cover-page-generator" className="text-accent-dark hover:underline">Cover Page Generator</Link>
        </p>
      </div>
    </div>
  );
}
