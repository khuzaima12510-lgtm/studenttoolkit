import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "How CGPA Is Calculated at Pakistani Universities",
  description:
    "A breakdown of how semester GPA and cumulative CGPA are calculated under the grading scales used by NUST, FAST-NU, COMSATS, and other HEC-affiliated universities.",
  alternates: { canonical: "/guides/how-cgpa-is-calculated-pakistan" },
};

export default function GuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the difference between GPA and CGPA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "GPA (Grade Point Average) measures performance in a single semester. CGPA (Cumulative Grade Point Average) is the credit-weighted average of GPA across every semester completed so far.",
        },
      },
      {
        "@type": "Question",
        name: "Is the grading scale the same at every Pakistani university?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. While most HEC-affiliated universities use a 4.0-point scale, the exact percentage cutoffs for each letter grade (A, B+, B, etc.) differ by institution — NUST, FAST-NU, COMSATS, PU, and NFC-IET each publish their own grading bands.",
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
          How CGPA Is Calculated at Pakistani Universities
        </h1>
        <span className="flex items-center gap-1 text-xs text-muted">
          <Clock className="h-3.5 w-3.5" /> 6 min read
        </span>
      </div>

      <div className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-accent-dark space-y-6 text-ink leading-relaxed">
        <p>
          If you&apos;re a student at a Pakistani university, you&apos;ve almost certainly seen your
          transcript report both a semester GPA and an overall CGPA — and if the difference (or the
          math behind it) has never quite clicked, you&apos;re not alone. Here&apos;s how it actually
          works.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">GPA vs. CGPA</h2>
        <p>
          <strong>GPA (Grade Point Average)</strong> reflects your performance in a single semester
          only. It&apos;s calculated by converting each course&apos;s letter grade into grade points
          (typically on a 0.0–4.0 scale), multiplying by the course&apos;s credit hours, summing those
          products, and dividing by the total credit hours for that semester.
        </p>
        <p>
          <strong>CGPA (Cumulative Grade Point Average)</strong> extends the same idea across every
          semester you&apos;ve completed. Instead of one semester&apos;s courses, you sum the
          credit-weighted grade points from all courses taken so far, and divide by your total
          cumulative credit hours.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">The formula</h2>
        <p className="bg-mint rounded-lg p-4 font-mono text-sm">
          CGPA = (Σ grade points × credit hours) ÷ (Σ credit hours)
        </p>
        <p>
          Each course contributes proportionally to its credit hours — a 3-credit course affects your
          CGPA about 50% more than a 2-credit course with the same grade.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">Why grading scales differ by university</h2>
        <p>
          The 4.0-point scale itself is fairly standard, but the percentage cutoffs that map to each
          letter grade are not. A score of 80% might be an A at one university and an A- at another.
          This is why a single &quot;universal&quot; percentage-to-GPA formula never quite matches
          your actual transcript — your specific university&apos;s grading policy (usually published
          in the student handbook or academic regulations document) is the authoritative source.
        </p>
        <p>
          Broadly, most HEC-affiliated universities in Pakistan — including NUST, FAST-NU, COMSATS,
          Punjab University, and NFC-IET — publish grading bands that fall within a similar range,
          but the exact boundaries (e.g. whether 84% rounds to an A or an A-) vary. Always check your
          own university&apos;s official policy before treating any calculator&apos;s output as final.
        </p>

        <h2 className="text-xl font-bold text-ink pt-4">A worked example</h2>
        <p>Suppose in one semester you took:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Course A — 3 credit hours — grade point 3.7</li>
          <li>Course B — 3 credit hours — grade point 4.0</li>
          <li>Course C — 2 credit hours — grade point 3.0</li>
        </ul>
        <p>
          Total quality points = (3.7×3) + (4.0×3) + (3.0×2) = 11.1 + 12.0 + 6.0 = 29.1
          <br />
          Total credit hours = 3 + 3 + 2 = 8
          <br />
          Semester GPA = 29.1 ÷ 8 = <strong>3.64</strong>
        </p>
        <p>
          Your CGPA after multiple semesters works the same way, just with every course you&apos;ve
          ever taken included in both sums.
        </p>

        <div className="bg-mint border border-border rounded-xl p-6 my-8">
          <p className="text-sm text-ink mb-3">
            Rather than doing this math by hand every semester, our CGPA Calculator handles the
            weighting automatically using your specific university&apos;s grading scale.
          </p>
          <Link
            href="/tools/cgpa-calculator"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark hover:text-ink"
          >
            Try the CGPA Calculator <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <AdSlot minHeight={100} className="my-8" />

        <h2 className="text-xl font-bold text-ink pt-4">Common mistakes students make</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Treating GPA as an average of grades instead of a weighted average.</strong> A 4-credit
            course with a B counts more than a 1-credit course with an A.
          </li>
          <li>
            <strong>Forgetting repeated/retaken courses have different policies per university</strong> — some
            replace the old grade in CGPA calculation, others average both attempts.
          </li>
          <li>
            <strong>Assuming a generic percentage-to-GPA conversion applies everywhere.</strong> Always check
            against your own institution&apos;s official grading table.
          </li>
        </ul>

        <p className="text-sm text-body pt-6 border-t border-border">
          Related: <Link href="/tools/percentage-gpa-converter" className="text-accent-dark hover:underline">Percentage ↔ GPA Converter</Link>
          {" · "}
          <Link href="/tools/grade-predictor" className="text-accent-dark hover:underline">Grade Predictor</Link>
        </p>
      </div>
    </div>
  );
}
