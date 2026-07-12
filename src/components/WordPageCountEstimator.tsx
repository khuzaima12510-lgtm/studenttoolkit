"use client";

import { useMemo, useState } from "react";
import { FileText, Info } from "lucide-react";

const FONT_WORDS_PER_PAGE: Record<string, Record<string, number>> = {
  "Times New Roman": { "1.0": 550, "1.5": 400, "2.0": 275 },
  Arial: { "1.0": 500, "1.5": 365, "2.0": 250 },
  Calibri: { "1.0": 520, "1.5": 380, "2.0": 260 },
};

type Mode = "wordsToPages" | "pagesToWords";

export default function WordPageCountEstimator() {
  const [mode, setMode] = useState<Mode>("wordsToPages");
  const [words, setWords] = useState("3000");
  const [pages, setPages] = useState("6");
  const [font, setFont] = useState("Times New Roman");
  const [spacing, setSpacing] = useState<"1.0" | "1.5" | "2.0">("2.0");
  const [fontSize, setFontSize] = useState<"11" | "12" | "14">("12");

  const wordsPerPage = useMemo(() => {
    const base = FONT_WORDS_PER_PAGE[font]?.[spacing] ?? 275;
    // Rough font-size adjustment relative to 12pt baseline.
    const sizeMultiplier = fontSize === "11" ? 1.1 : fontSize === "14" ? 0.85 : 1.0;
    return Math.round(base * sizeMultiplier);
  }, [font, spacing, fontSize]);

  const estimatedPages = useMemo(() => {
    const w = parseInt(words, 10);
    if (Number.isNaN(w) || w <= 0) return null;
    return Math.max(1, Math.round((w / wordsPerPage) * 10) / 10);
  }, [words, wordsPerPage]);

  const estimatedWords = useMemo(() => {
    const p = parseFloat(pages);
    if (Number.isNaN(p) || p <= 0) return null;
    return Math.round(p * wordsPerPage);
  }, [pages, wordsPerPage]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 font-sans">
      <div className="text-center mb-10 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          Word & Page Count Estimator
        </h1>
        <p className="text-body max-w-xl mx-auto">
          Figure out how many pages your assignment or thesis word count will fill — or how many
          words you need to hit a page target — based on font, size, and spacing.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-xs p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Font</label>
            <select
              value={font}
              onChange={(e) => setFont(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-border-strong outline-hidden focus:border-accent focus:ring-2 focus:ring-accent-soft"
            >
              {Object.keys(FONT_WORDS_PER_PAGE).map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Font Size</label>
            <select
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value as typeof fontSize)}
              className="w-full px-3 py-2.5 rounded-lg border border-border-strong outline-hidden focus:border-accent focus:ring-2 focus:ring-accent-soft"
            >
              <option value="11">11pt</option>
              <option value="12">12pt</option>
              <option value="14">14pt</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Line Spacing</label>
            <select
              value={spacing}
              onChange={(e) => setSpacing(e.target.value as typeof spacing)}
              className="w-full px-3 py-2.5 rounded-lg border border-border-strong outline-hidden focus:border-accent focus:ring-2 focus:ring-accent-soft"
            >
              <option value="1.0">Single (1.0)</option>
              <option value="1.5">1.5 lines</option>
              <option value="2.0">Double (2.0)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="inline-flex rounded-lg border border-border-strong bg-mint p-1">
            <button
              onClick={() => setMode("wordsToPages")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                mode === "wordsToPages" ? "bg-accent-dark text-white" : "text-body hover:bg-white"
              }`}
            >
              Words → Pages
            </button>
            <button
              onClick={() => setMode("pagesToWords")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                mode === "pagesToWords" ? "bg-accent-dark text-white" : "text-body hover:bg-white"
              }`}
            >
              Pages → Words
            </button>
          </div>
        </div>

        {mode === "wordsToPages" ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Word Count</label>
              <input
                type="number"
                min={1}
                value={words}
                onChange={(e) => setWords(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border-strong focus:border-accent focus:ring-2 focus:ring-accent-soft outline-hidden text-lg"
              />
            </div>
            {estimatedPages !== null && (
              <div className="flex items-center gap-4 bg-mint rounded-xl p-6">
                <FileText className="h-8 w-8 text-accent shrink-0" />
                <div>
                  <p className="text-sm text-accent-dark font-medium">Estimated Page Count</p>
                  <p className="text-4xl font-extrabold text-accent-dark">~{estimatedPages} pages</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Target Pages</label>
              <input
                type="number"
                min={0.1}
                step={0.5}
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border-strong focus:border-accent focus:ring-2 focus:ring-accent-soft outline-hidden text-lg"
              />
            </div>
            {estimatedWords !== null && (
              <div className="flex items-center gap-4 bg-mint rounded-xl p-6">
                <FileText className="h-8 w-8 text-accent shrink-0" />
                <div>
                  <p className="text-sm text-accent-dark font-medium">Estimated Word Count Needed</p>
                  <p className="text-4xl font-extrabold text-accent-dark">~{estimatedWords} words</p>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex items-start gap-2 text-xs text-body bg-mint rounded-lg p-3">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          <p>
            Estimates assume standard 1-inch margins and no large images/tables. Actual page count
            in Word/Google Docs may vary — use the Thesis & Assignment Format Checker to verify a
            real draft once you have one.
          </p>
        </div>
      </div>
    </div>
  );
}
