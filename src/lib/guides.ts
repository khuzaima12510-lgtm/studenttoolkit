export interface GuideEntry {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  category: string;
}

export const GUIDES: GuideEntry[] = [
  {
    slug: "how-cgpa-is-calculated-pakistan",
    title: "How CGPA Is Calculated at Pakistani Universities",
    description:
      "A breakdown of how semester GPA and cumulative CGPA are calculated under the grading scales used by NUST, FAST-NU, COMSATS, and other HEC-affiliated universities.",
    readTime: "6 min read",
    category: "Academics",
  },
  {
    slug: "hec-thesis-formatting-guidelines",
    title: "HEC Thesis & Assignment Formatting Guidelines Explained",
    description:
      "What HEC and most Pakistani university supervisors actually expect for fonts, margins, spacing, and structure in a thesis or major assignment.",
    readTime: "7 min read",
    category: "Academics",
  },
  {
    slug: "fresh-graduate-resume-tips-pakistan",
    title: "Resume Tips for Fresh Graduates in the Pakistani Job Market",
    description:
      "How fresh graduates with limited work experience can build a resume that gets noticed by recruiters in Pakistan — structure, projects, and common mistakes to avoid.",
    readTime: "8 min read",
    category: "Careers",
  },
];
