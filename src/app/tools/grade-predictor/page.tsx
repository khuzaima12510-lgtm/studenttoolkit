import type { Metadata } from "next";
import GradePredictor from "@/components/GradePredictor";

export const metadata: Metadata = {
  title: "Grade & Marks Predictor - What Do I Need on My Final?",
  description:
    "Enter your course assessment weights and marks so far to calculate exactly what score you need on remaining exams to hit your target final grade.",
  alternates: { canonical: "/tools/grade-predictor" },
};

export default function Page() {
  return <GradePredictor />;
}
