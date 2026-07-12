import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "HEC Thesis & Assignment Formatting Guidelines Explained",
  description:
    "What HEC and most Pakistani university supervisors actually expect for fonts, margins, spacing, and structure in a thesis or major assignment.",
  alternates: { canonical: "/guides/hec-thesis-formatting-guidelines" },
};

export default function GuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What font and size does HEC recommend for a thesis?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Times New Roman 12pt for body text is the most common standard across Pakistani universities, though some departments accept Arial or Calibri — always check your specific department's style guide first.",
        },
      },
      {
        "@type": "Question",
        name: "What margins are typically required for a thesis?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A 1-inch margin on all sides is the most common default, though many universities require a wider left margin (often 1.5 inches) to accommodate binding.",
        },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mb-8 space-y-3">
        <span className="text-xs font-semibold text-accent-dark uppercase tracking-wide">Academics</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          HEC Thesis & Assignment Formatting Guidelines Explained
        </h1>
        <span className="flex items-center gap-1 text-xs text-muted">
          <Clock className="h-3.5 w-3.5" /> 7 min read
        </span>
      </div>

      <div className="prose prose-slate max-w-none space-y-6 text-ink leading-relaxed">
        <p>
          Formatting rarely determines whether your thesis or assignment passes on academic merit —
          but getting it wrong is one of the most common (and easily avoidable) reasons supervisors
          send work back for revision before they&apos;ll even read the content. Here&apos;s what
          most Pakistani university formatting requirements have in common, and where they typically
          diverge.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">Font and size</h2>
        <p>
          <strong>Times New Roman, 12pt</strong> is the most widely used standard for thesis and
          assignment body text across HEC-affiliated universities. Headings are often slightly
          larger (14–16pt) and bolded. A minority of departments — particularly in computer science
          or design programs — accept Arial or Calibri instead. Check your department&apos;s specific
          style guide or thesis manual rather than assuming.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">Margins</h2>
        <p>
          A <strong>1-inch margin on all sides</strong> is the most common baseline. However, many
          universities require a wider left margin — often 1.5 inches — to leave room for spiral or
          hardcover binding, since thesis submissions are frequently bound as physical copies. If
          your university requires binding, check this before your final print.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">Line spacing</h2>
        <p>
          Double spacing (2.0) is standard for thesis body text in most programs, though some
          allow 1.5 spacing for space efficiency on longer documents. Cover pages and title pages are
          usually exempt from this rule and use custom spacing for visual layout.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">Typical structural requirements</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Cover/title page</strong> — university name, department, project title, student details, supervisor name, submission date.</li>
          <li><strong>Table of contents</strong> — auto-generated, matching your heading structure.</li>
          <li><strong>Abstract</strong> — usually 150–300 words summarizing the work.</li>
          <li><strong>Chapter numbering</strong> — sequential (Chapter 1, 2, 3...) with consistent heading styles throughout.</li>
          <li><strong>References/Bibliography</strong> — in the citation style your department requires (commonly IEEE for engineering/CS, APA for social sciences and business).</li>
        </ul>

        <h2 className="text-xl font-bold text-ink pt-4">Why supervisors care about this</h2>
        <p>
          Formatting consistency signals attention to detail and makes a document easier to review —
          a thesis with inconsistent fonts, unpredictable spacing, or missing page numbers is
          genuinely harder to grade fairly, since reviewers have to work around the noise to evaluate
          the actual content. Getting the mechanical parts right first means your supervisor&apos;s
          feedback time goes toward your arguments, not your formatting.
        </p>

        <div className="bg-mint border border-border rounded-xl p-6 my-8">
          <p className="text-sm text-ink mb-3">
            Already have a draft? Our Format Checker scans your .docx file in-memory and flags font,
            margin, and word-count issues instantly — no upload is stored.
          </p>
          <Link
            href="/tools/assignment-checker"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark hover:text-ink"
          >
            Try the Format Checker <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <AdSlot minHeight={100} className="my-8" />

        <h2 className="text-xl font-bold text-ink pt-4">A note on official policy</h2>
        <p>
          HEC itself sets broad research-quality and plagiarism-threshold guidance for higher
          education institutions, but exact thesis <em>formatting</em> specifications (fonts, margins,
          binding requirements) are typically set at the university or department level, not
          centrally by HEC. Always confirm against your own department&apos;s current thesis manual —
          these guidelines are common patterns, not a substitute for your official requirements.
        </p>

        <p className="text-sm text-body pt-6 border-t border-border">
          Related: <Link href="/tools/cover-page-generator" className="text-accent-dark hover:underline">Cover Page Generator</Link>
          {" · "}
          <Link href="/tools/word-page-count-estimator" className="text-accent-dark hover:underline">Word & Page Count Estimator</Link>
        </p>
      </div>
    </div>
  );
}
