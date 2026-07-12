import type { Metadata } from "next";
import { BookOpen, Scale, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Usage guidelines, academic integrity, and standard conditions for StudentToolkit.",
  alternates: { canonical: "/terms" },
};

export default function TermsOfService() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 font-sans">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Terms of Service</h1>
        <p className="mt-4 text-lg text-body">
          Usage guidelines, academic integrity, and standard conditions for StudentToolkit.
        </p>
      </div>

      <div className="space-y-8 text-ink leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-ink mb-3 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-accent" /> 1. Operational Framework
          </h2>
          <p>
            StudentToolkit provides academic helper utilities for educational purposes. All outputs generated
            by the platform (such as resumes, GPA calculations, formatting analysis, and cover sheets) are
            generated dynamically based on direct user input.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3 flex items-center gap-2">
            <Scale className="h-5 w-5 text-accent" /> 2. Academic Integrity & Proper Use
          </h2>
          <p>
            The tools are meant to simplify formatting and basic administration for student coursework. We
            expect all students to use this tool within the bounds of their respective universities&apos;
            academic rules:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-2 text-body">
            <li>
              <strong>Accuracy of Information:</strong> The GPA Calculator provides projections based on
              user-supplied parameters and static university grading bands. It is not an official transcript
              and should not be presented as one.
            </li>
            <li>
              <strong>Copyright & Formatting:</strong> The cover pages are generated using standard layouts
              typical of NFC-IET, NUST, FAST-NU, COMSATS, PU, and other universities, but final compliance must
              be reviewed by the student according to their course supervisor&apos;s specific guidelines.
            </li>
            <li>
              <strong>Assignment Checker:</strong> The file analysis tool acts as a style guide and margin
              checker. Passing our checking criteria does not guarantee a higher grade or plagiarism-free
              status.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-accent" /> 3. Limitation of Liability
          </h2>
          <p>
            The software is provided &quot;as is&quot;, without warranty of any kind. StudentToolkit, its
            contributors, and developers shall not be liable for any claims, grading penalties, academic
            suspension, missed submission deadlines, or software errors resulting from the use or
            interpretation of our calculated data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">4. Intellectual Property</h2>
          <p>
            Any templates, resume structures, or document frameworks generated belong to the respective user
            for personal and academic use. No attribution or payment is required to use, share, or submit any
            files produced by StudentToolkit.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">5. Advertising</h2>
          <p>
            StudentToolkit is a free service supported by third-party advertising. By using this site you
            acknowledge that ads may be displayed alongside tool content. See our{" "}
            <a href="/privacy" className="text-accent-dark hover:underline">
              Privacy Policy
            </a>{" "}
            for details on how advertising partners use cookies.
          </p>
        </section>

        <section className="border-t border-border-strong pt-8 mt-12 text-center text-xs text-body">
          Last Updated: July 2026. Feel free to use these tools to speed up your academic workflow!
        </section>
      </div>
    </div>
  );
}
