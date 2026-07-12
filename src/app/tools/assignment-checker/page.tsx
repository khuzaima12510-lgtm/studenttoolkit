import type { Metadata } from "next";
import AssignmentChecker from "@/components/AssignmentChecker";

export const metadata: Metadata = {
  title: "Thesis & Assignment Formatting Checker (.docx Analyzer)",
  description:
    "Scan your assignment or thesis draft .docx files in-memory. Instantly audit font compliance, margins, section distributions, and word counts with zero data storage.",
  alternates: { canonical: "/tools/assignment-checker" },
};

export default function Page() {
  return <AssignmentChecker />;
}
