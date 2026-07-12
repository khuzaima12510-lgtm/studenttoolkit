"use client";

import { useMemo, useState } from "react";
import { ArrowRightLeft, Info } from "lucide-react";

// Common Pakistani-university-style percentage -> 4.0 GPA scale (piecewise linear
// approximation of the bands used by HEC-affiliated universities).
const BANDS: { min: number; max: number; gpa: number; grade: string }[] = [
  { min: 85, max: 100, gpa: 4.0, grade: "A+" },
  { min: 80, max: 84.99, gpa: 4.0, grade: "A" },
  { min: 75, max: 79.99, gpa: 3.7, grade: "A-" },
  { min: 71, max: 74.99, gpa: 3.4, grade: "B+" },
  { min: 68, max: 70.99, gpa: 3.0, grade: "B" },
  { min: 64, max: 67.99, gpa: 2.7, grade: "B-" },
  { min: 61, max: 63.99, gpa: 2.4, grade: "C+" },
  { min: 58, max: 60.99, gpa: 2.0, grade: "C" },
  { min: 54, max: 57.99, gpa: 1.7, grade: "C-" },
  { min: 50, max: 53.99, gpa: 1.0, grade: "D" },
  { min: 0, max: 49.99, gpa: 0.0, grade: "F" },
];

function percentageToGpa(pct: number) {
  const band = BANDS.find((b) => pct >= b.min && pct <= b.max);
  return band || BANDS[BANDS.length - 1];
}

function gpaToPercentage(gpa: number) {
  // Reverse-map to the midpoint of the matching band (approximation, clearly labeled as such).
  const band = BANDS.find((b) => Math.abs(b.gpa - gpa) < 0.001) || BANDS.reduce((closest, b) =>
    Math.abs(b.gpa - gpa) < Math.abs(closest.gpa - gpa) ? b : closest
  );
  return { pct: (band.min + band.max) / 2, grade: band.grade };
}

export default function PercentageGpaConverter() {
  const [mode, setMode] = useState<"pctToGpa" | "gpaToPct">("pctToGpa");
  const [percentage, setPercentage] = useState("75");
  const [gpa, setGpa] = useState("3.5");

  const pctResult = useMemo(() => {
    const p = parseFloat(percentage);
    if (Number.isNaN(p) || p < 0 || p > 100) return null;
    return percentageToGpa(p);
  }, [percentage]);

  const gpaResult = useMemo(() => {
    const g = parseFloat(gpa);
    if (Number.isNaN(g) || g < 0 || g > 4) return null;
    return gpaToPercentage(g);
  }, [gpa]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 font-sans">
      <div className="text-center mb-10 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          Percentage ↔ GPA Converter
        </h1>
        <p className="text-body max-w-xl mx-auto">
          Convert your marks percentage to a 4.0-scale GPA (or the reverse) using grading bands
          common across Pakistani universities.
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="inline-flex rounded-lg border border-border-strong bg-white p-1">
          <button
            onClick={() => setMode("pctToGpa")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              mode === "pctToGpa" ? "bg-accent-dark text-white" : "text-body hover:bg-mint"
            }`}
          >
            % → GPA
          </button>
          <button
            onClick={() => setMode("gpaToPct")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              mode === "gpaToPct" ? "bg-accent-dark text-white" : "text-body hover:bg-mint"
            }`}
          >
            GPA → %
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-xs p-6 sm:p-8">
        {mode === "pctToGpa" ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Percentage (0–100)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border-strong focus:border-accent focus:ring-2 focus:ring-accent-soft outline-hidden text-lg"
              />
            </div>
            {pctResult ? (
              <div className="flex items-center justify-between bg-mint rounded-xl p-6">
                <div>
                  <p className="text-sm text-accent-dark font-medium">Estimated GPA</p>
                  <p className="text-4xl font-extrabold text-accent-dark">{pctResult.gpa.toFixed(2)}</p>
                </div>
                <ArrowRightLeft className="h-6 w-6 text-accent" />
                <div className="text-right">
                  <p className="text-sm text-accent-dark font-medium">Letter Grade</p>
                  <p className="text-4xl font-extrabold text-accent-dark">{pctResult.grade}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-red-500">Enter a percentage between 0 and 100.</p>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">GPA (0.0–4.0)</label>
              <input
                type="number"
                min={0}
                max={4}
                step={0.01}
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border-strong focus:border-accent focus:ring-2 focus:ring-accent-soft outline-hidden text-lg"
              />
            </div>
            {gpaResult ? (
              <div className="flex items-center justify-between bg-mint rounded-xl p-6">
                <div>
                  <p className="text-sm text-accent-dark font-medium">Estimated Percentage</p>
                  <p className="text-4xl font-extrabold text-accent-dark">{gpaResult.pct.toFixed(1)}%</p>
                </div>
                <ArrowRightLeft className="h-6 w-6 text-accent" />
                <div className="text-right">
                  <p className="text-sm text-accent-dark font-medium">Letter Grade</p>
                  <p className="text-4xl font-extrabold text-accent-dark">{gpaResult.grade}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-red-500">Enter a GPA between 0.0 and 4.0.</p>
            )}
          </div>
        )}

        <div className="mt-6 flex items-start gap-2 text-xs text-body bg-mint rounded-lg p-3">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          <p>
            This is a general approximation. Exact grading bands vary by university (see the CGPA
            Calculator for scale-specific results at NUST, FAST, COMSATS, PU, and NFC-IET) — always
            confirm against your own institution&apos;s official policy for anything that affects
            your transcript.
          </p>
        </div>
      </div>
    </div>
  );
}
