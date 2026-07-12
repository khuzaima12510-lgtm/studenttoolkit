import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight, Clock } from "lucide-react";
import { GUIDES } from "@/lib/guides";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Guides & Articles for University Students",
  description:
    "Practical guides on CGPA calculation, HEC thesis formatting rules, and resume tips for fresh graduates in Pakistan.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 font-sans">
      <div className="text-center mb-12 space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-mint text-accent-dark border border-border">
          <BookOpen className="h-3.5 w-3.5" /> Guides
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          Guides for Pakistani University Students
        </h1>
        <p className="text-body max-w-xl mx-auto">
          Practical, no-fluff explainers on grading, formatting rules, and career prep — written to
          go alongside our free tools.
        </p>
      </div>

      <AdSlot minHeight={100} className="mb-10" />

      <div className="space-y-4">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group block bg-white rounded-xl border border-border hover:border-border-strong shadow-xs hover:shadow-md transition-all p-6"
          >
            <span className="text-xs font-semibold text-accent-dark uppercase tracking-wide">{guide.category}</span>
            <h2 className="text-lg font-bold text-ink mt-1 group-hover:text-accent-dark transition-colors">
              {guide.title}
            </h2>
            <p className="text-sm text-body mt-2 leading-relaxed">{guide.description}</p>
            <div className="flex items-center justify-between mt-4">
              <span className="flex items-center gap-1 text-xs text-muted">
                <Clock className="h-3.5 w-3.5" /> {guide.readTime}
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-accent-dark">
                Read guide <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
