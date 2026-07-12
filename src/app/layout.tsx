import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ConsentBanner from "@/components/ConsentBanner";
import AnalyticsScripts from "@/components/AnalyticsScripts";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://studenttoolkit.pk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "StudentToolkit - Free GPA Calculator, Cover Page Generator & Resume Builder",
    template: "%s | StudentToolkit",
  },
  description:
    "Free stateless academic tools for university students in Pakistan. Calculate GPA/CGPA, generate professional cover pages, build resumes, and check assignment formatting. No login, zero data retention.",
  keywords: [
    "CGPA calculator Pakistan",
    "GPA calculator NUST FAST COMSATS",
    "assignment cover page generator",
    "resume builder for students",
    "thesis format checker Pakistan",
  ],
  openGraph: {
    type: "website",
    siteName: "StudentToolkit",
    locale: "en_PK",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "StudentToolkit",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AnalyticsScripts />
      </head>
      <body className="min-h-screen bg-surface flex flex-col font-sans text-ink antialiased">
        <NavBar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <ConsentBanner />
      </body>
    </html>
  );
}
