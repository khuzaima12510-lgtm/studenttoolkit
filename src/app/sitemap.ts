import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://studenttoolkit.pk";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/tools/cgpa-calculator",
    "/tools/cover-page-generator",
    "/tools/resume-builder",
    "/tools/assignment-checker",
    "/tools/percentage-gpa-converter",
    "/tools/word-page-count-estimator",
    "/tools/grade-predictor",
    "/guides",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const guideEntries: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...guideEntries];
}
