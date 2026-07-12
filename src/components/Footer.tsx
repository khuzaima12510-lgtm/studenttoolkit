import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-mint border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center justify-center h-7 w-7 rounded-full bg-accent-dark text-mint font-display font-bold text-xs">
                St
              </span>
              <span className="font-display font-bold text-base text-ink">
                Student<span className="text-accent">Toolkit</span>
              </span>
            </div>
            <p className="text-sm text-body leading-relaxed max-w-sm">
              Free utility tools built for Pakistani university students — GPA calculation, cover
              pages, resumes, and thesis formatting checks, without an account or a data trail.
            </p>
          </div>

          <div>
            <h3 className="text-ink text-xs font-semibold tracking-wider uppercase mb-4">Tools</h3>
            <ul className="space-y-2.5 text-sm text-body">
              <li>
                <Link href="/tools/cgpa-calculator" className="hover:text-accent-dark transition-colors">
                  CGPA / GPA Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/cover-page-generator" className="hover:text-accent-dark transition-colors">
                  Cover Page Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/resume-builder" className="hover:text-accent-dark transition-colors">
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link href="/tools/assignment-checker" className="hover:text-accent-dark transition-colors">
                  Format Checker
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-accent-dark transition-colors">
                  Guides & Articles
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-ink text-xs font-semibold tracking-wider uppercase mb-4">Privacy</h3>
            <div className="bg-surface rounded-2xl p-5 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
                <span className="text-sm font-semibold text-ink">Nothing is stored</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Files and personal details are processed in-memory and discarded immediately. Ads
                and anonymous analytics keep this free — see our Privacy Policy for details.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border-strong flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted">
          <p>&copy; {currentYear} StudentToolkit Pakistan.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-accent-dark transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent-dark transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
