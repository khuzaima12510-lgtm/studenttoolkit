"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, Target } from "lucide-react";

interface Assessment {
  id: string;
  name: string;
  weight: string; // percentage of final grade
  obtained: string; // marks obtained, out of 100, or blank if not yet done
}

const uid = () => Math.random().toString(36).slice(2, 9);

export default function GradePredictor() {
  const [assessments, setAssessments] = useState<Assessment[]>([
    { id: uid(), name: "Quizzes", weight: "10", obtained: "80" },
    { id: uid(), name: "Assignments", weight: "10", obtained: "90" },
    { id: uid(), name: "Midterm", weight: "30", obtained: "70" },
    { id: uid(), name: "Final Exam", weight: "50", obtained: "" },
  ]);
  const [targetGrade, setTargetGrade] = useState("80");

  const addRow = () =>
    setAssessments((prev) => [...prev, { id: uid(), name: "New Assessment", weight: "", obtained: "" }]);

  const removeRow = (id: string) => setAssessments((prev) => prev.filter((a) => a.id !== id));

  const updateRow = (id: string, field: keyof Assessment, value: string) =>
    setAssessments((prev) => prev.map((a) => (a.id === id ? { ...a, [field]: value } : a)));

  const totalWeight = useMemo(
    () => assessments.reduce((sum, a) => sum + (parseFloat(a.weight) || 0), 0),
    [assessments]
  );

  const { completedContribution, remainingWeight, remainingRows } = useMemo(() => {
    let completed = 0;
    let remaining = 0;
    const remRows: Assessment[] = [];
    for (const a of assessments) {
      const w = parseFloat(a.weight) || 0;
      const o = parseFloat(a.obtained);
      if (a.obtained.trim() !== "" && !Number.isNaN(o)) {
        completed += (o / 100) * w;
      } else {
        remaining += w;
        remRows.push(a);
      }
    }
    return { completedContribution: completed, remainingWeight: remaining, remainingRows: remRows };
  }, [assessments]);

  const currentGrade = totalWeight > 0 ? (completedContribution / (totalWeight - remainingWeight || 1)) * 100 : 0;

  const target = parseFloat(targetGrade);
  const neededOnRemaining = useMemo(() => {
    if (Number.isNaN(target) || remainingWeight <= 0) return null;
    const needed = ((target - completedContribution) / remainingWeight) * 100;
    return needed;
  }, [target, completedContribution, remainingWeight]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 font-sans">
      <div className="text-center mb-10 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          Grade / Marks Predictor
        </h1>
        <p className="text-body max-w-xl mx-auto">
          Enter your course assessments and their weights to see what you need on remaining exams
          to hit your target final grade.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-xs p-6 sm:p-8 space-y-6">
        <div className="space-y-3">
          <div className="hidden sm:grid grid-cols-12 gap-3 text-xs font-semibold text-body uppercase tracking-wide px-1">
            <span className="col-span-5">Assessment</span>
            <span className="col-span-3">Weight (%)</span>
            <span className="col-span-3">Marks Obtained (%)</span>
            <span className="col-span-1"></span>
          </div>
          {assessments.map((a) => (
            <div key={a.id} className="grid grid-cols-12 gap-3 items-center">
              <input
                value={a.name}
                onChange={(e) => updateRow(a.id, "name", e.target.value)}
                placeholder="e.g. Final Exam"
                className="col-span-5 px-3 py-2 rounded-lg border border-border-strong outline-hidden focus:border-accent focus:ring-2 focus:ring-accent-soft text-sm"
              />
              <input
                type="number"
                min={0}
                max={100}
                value={a.weight}
                onChange={(e) => updateRow(a.id, "weight", e.target.value)}
                placeholder="Weight"
                className="col-span-3 px-3 py-2 rounded-lg border border-border-strong outline-hidden focus:border-accent focus:ring-2 focus:ring-accent-soft text-sm"
              />
              <input
                type="number"
                min={0}
                max={100}
                value={a.obtained}
                onChange={(e) => updateRow(a.id, "obtained", e.target.value)}
                placeholder="Not done yet"
                className="col-span-3 px-3 py-2 rounded-lg border border-border-strong outline-hidden focus:border-accent focus:ring-2 focus:ring-accent-soft text-sm"
              />
              <button
                onClick={() => removeRow(a.id)}
                className="col-span-1 flex justify-center text-muted hover:text-red-500 transition-colors"
                aria-label="Remove assessment"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            onClick={addRow}
            className="flex items-center gap-1.5 text-sm font-medium text-accent-dark hover:text-accent-dark mt-2"
          >
            <Plus className="h-4 w-4" /> Add Assessment
          </button>
        </div>

        <div
          className={`text-xs rounded-lg px-3 py-2 ${
            Math.abs(totalWeight - 100) < 0.01
              ? "bg-emerald-50 text-emerald-700"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          Total weight: {totalWeight}% {Math.abs(totalWeight - 100) < 0.01 ? "✓" : "(should add up to 100%)"}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-mint rounded-xl p-5">
            <p className="text-sm text-body font-medium">Current grade (completed work only)</p>
            <p className="text-3xl font-extrabold text-ink mt-1">
              {remainingWeight < totalWeight ? `${currentGrade.toFixed(1)}%` : "—"}
            </p>
          </div>
          <div className="bg-mint rounded-xl p-5">
            <label className="text-sm text-accent-dark font-medium block mb-1">Target final grade (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              value={targetGrade}
              onChange={(e) => setTargetGrade(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border-strong outline-hidden bg-white text-lg font-bold text-accent-dark"
            />
          </div>
        </div>

        {remainingWeight > 0 && neededOnRemaining !== null && (
          <div className="flex items-start gap-3 bg-accent-dark text-white rounded-xl p-5">
            <Target className="h-6 w-6 text-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-muted">
                On the remaining {remainingWeight}% of your grade ({remainingRows.map((r) => r.name).join(", ") || "ungraded items"}),
                you need to average:
              </p>
              <p className="text-3xl font-extrabold mt-1">
                {neededOnRemaining > 100
                  ? "Not achievable"
                  : neededOnRemaining < 0
                    ? "Already secured ✓"
                    : `${neededOnRemaining.toFixed(1)}%`}
              </p>
            </div>
          </div>
        )}

        {remainingWeight === 0 && totalWeight > 0 && (
          <div className="bg-emerald-50 text-emerald-700 rounded-xl p-5 text-center">
            <p className="text-sm font-medium">All assessments entered — your final grade is:</p>
            <p className="text-3xl font-extrabold mt-1">{currentGrade.toFixed(1)}%</p>
          </div>
        )}
      </div>
    </div>
  );
}
