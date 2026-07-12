import type { Metadata } from "next";
import WordPageCountEstimator from "@/components/WordPageCountEstimator";

export const metadata: Metadata = {
  title: "Word Count to Page Count Estimator",
  description:
    "How many pages is 3000 words? Estimate page count from word count (or vice versa) based on font, size, and line spacing — perfect for assignment and thesis planning.",
  alternates: { canonical: "/tools/word-page-count-estimator" },
};

export default function Page() {
  return <WordPageCountEstimator />;
}
