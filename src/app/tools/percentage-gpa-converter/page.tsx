import type { Metadata } from "next";
import PercentageGpaConverter from "@/components/PercentageGpaConverter";

export const metadata: Metadata = {
  title: "Percentage to GPA Converter (and GPA to Percentage)",
  description:
    "Instantly convert your marks percentage to a 4.0-scale GPA or vice versa, using grading bands common across Pakistani universities. Free and stateless.",
  alternates: { canonical: "/tools/percentage-gpa-converter" },
};

export default function Page() {
  return <PercentageGpaConverter />;
}
