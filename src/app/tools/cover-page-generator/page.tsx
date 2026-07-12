import type { Metadata } from "next";
import CoverPageGenerator from "@/components/CoverPageGenerator";

export const metadata: Metadata = {
  title: "Assignment Cover Page Generator (Word & PDF)",
  description:
    "Design beautiful and compliant university cover sheets and project title pages. Dynamic fields for roll numbers, instructors, and custom spacing. Instant exports.",
  alternates: { canonical: "/tools/cover-page-generator" },
};

export default function Page() {
  return <CoverPageGenerator />;
}
