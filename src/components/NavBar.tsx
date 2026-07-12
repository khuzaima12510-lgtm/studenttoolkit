"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "CGPA Calculator", href: "/tools/cgpa-calculator" },
  { name: "Cover Page", href: "/tools/cover-page-generator" },
  { name: "Resume Builder", href: "/tools/resume-builder" },
  { name: "Format Checker", href: "/tools/assignment-checker" },
  { name: "% ↔ GPA", href: "/tools/percentage-gpa-converter" },
  { name: "Word/Page Count", href: "/tools/word-page-count-estimator" },
  { name: "Grade Predictor", href: "/tools/grade-predictor" },
  { name: "Guides", href: "/guides" },
];

const primaryNav = navigation.slice(0, 4);

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-surface/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="StudentToolkit home">
            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-accent-dark text-mint font-display font-bold text-sm">
              St
            </span>
            <span className="font-display font-bold text-lg tracking-tight text-ink">
              Student<span className="text-accent">Toolkit</span>
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:space-x-1">
            {primaryNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive ? "bg-mint text-accent-dark" : "text-body hover:text-ink hover:bg-mint/60"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <Link
              href="/guides"
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                pathname?.startsWith("/guides") ? "bg-mint text-accent-dark" : "text-body hover:text-ink hover:bg-mint/60"
              }`}
            >
              Guides
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/tools/cgpa-calculator"
              className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold bg-accent-dark text-white hover:opacity-90 transition-opacity"
            >
              Open a tool
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-full text-body hover:bg-mint transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-surface border-t border-border" id="mobile-menu">
          <div className="px-3 pt-3 pb-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? "bg-mint text-accent-dark" : "text-body hover:bg-mint/60"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <Link
              href="/tools/cgpa-calculator"
              onClick={() => setIsOpen(false)}
              className="block text-center mt-3 px-4 py-2.5 rounded-full text-sm font-semibold bg-accent-dark text-white"
            >
              Open a tool
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
