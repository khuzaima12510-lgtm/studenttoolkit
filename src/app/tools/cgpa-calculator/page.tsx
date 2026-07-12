import type { Metadata } from "next";
import CGPACalculator from "@/components/CGPACalculator";

export const metadata: Metadata = {
  title: "Free Semester GPA & CGPA Calculator for Pakistani Universities",
  description:
    "Calculate your semester GPA or cumulative CGPA with precise custom university grading scales for NUST, FAST, COMSATS, PU, and NFC-IET. Free and stateless.",
  alternates: { canonical: "/tools/cgpa-calculator" },
};

export default function Page() {
  return <CGPACalculator />;
}
