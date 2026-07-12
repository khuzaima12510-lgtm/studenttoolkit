import type { Metadata } from "next";
import ResumeBuilder from "@/components/ResumeBuilder";

export const metadata: Metadata = {
  title: "Fresh Graduate Resume & CV Builder",
  description:
    "Build premium industry-standard student resumes with zero login. Tailored sections for university projects, GPA integration, and elegant design templates.",
  alternates: { canonical: "/tools/resume-builder" },
};

export default function Page() {
  return <ResumeBuilder />;
}
