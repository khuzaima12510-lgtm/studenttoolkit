import type { Metadata } from "next";
import { ShieldAlert, RefreshCw, ServerOff, FileLock } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Our commitment to zero-retention file processing, plus full disclosure of the analytics and advertising services used to keep StudentToolkit free.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 font-sans">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Privacy Policy</h1>
        <p className="mt-4 text-lg text-body">
          Our commitment to zero-retention file processing and honest disclosure of how we keep this free.
        </p>
      </div>

      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-10 flex items-start space-x-4">
        <ShieldAlert className="h-6 w-6 text-emerald-600 shrink-0 mt-1" />
        <div>
          <h2 className="text-lg font-semibold text-emerald-900">Zero-Data Retention Guarantee (Your Files)</h2>
          <p className="mt-2 text-sm text-emerald-800 leading-relaxed">
            StudentToolkit does not have a document database. We do not require account creation, login, or
            registration to use any tool. When you upload a file to the formatting checker, or enter personal
            data for a resume or cover page, that data is processed strictly in-memory and is never written to
            disk, log files, or a database. This guarantee covers your <strong>content</strong> — the files and
            personal details you type in. It does not cover general traffic analytics, which are described below.
          </p>
        </div>
      </div>

      <div className="space-y-8 text-ink leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-ink mb-3">1. Content We Do Not Collect</h2>
          <ul className="list-disc pl-5 mt-2 space-y-2 text-body">
            <li>
              <strong>Personal Information:</strong> Your name, phone number, email, address, and career details
              used in the Cover Page and Resume Builders live only in your browser&apos;s memory and are discarded
              on refresh.
            </li>
            <li>
              <strong>Files & Uploads:</strong> Files dropped into the Thesis and Assignment Checker are parsed in
              volatile server memory, inspected, and instantly discarded once a response is returned.
            </li>
            <li>
              <strong>Academic Performance:</strong> Grades, courses, and GPA figures entered in the CGPA
              calculator are processed in your browser. We do not see your marks.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">2. Document Generation Architecture</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-6">
            <div className="border border-border rounded-lg p-4 text-center">
              <ServerOff className="h-8 w-8 text-accent mx-auto mb-2" />
              <h3 className="font-semibold text-ink text-sm">No Content Logs</h3>
              <p className="text-xs text-body mt-1">
                Our APIs do not write your uploaded files or form input to any permanent log file.
              </p>
            </div>
            <div className="border border-border rounded-lg p-4 text-center">
              <RefreshCw className="h-8 w-8 text-accent mx-auto mb-2" />
              <h3 className="font-semibold text-ink text-sm">Volatile Processing</h3>
              <p className="text-xs text-body mt-1">
                Files are buffered in memory and cleared within milliseconds of returning a response.
              </p>
            </div>
            <div className="border border-border rounded-lg p-4 text-center">
              <FileLock className="h-8 w-8 text-accent mx-auto mb-2" />
              <h3 className="font-semibold text-ink text-sm">Secure HTTPS</h3>
              <p className="text-xs text-body mt-1">
                All communication is encrypted in transit using TLS.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">3. Advertising</h2>
          <p>
            StudentToolkit is free to use and is funded by advertising. We use Google AdSense and/or other
            third-party ad networks to display ads. These providers may use cookies, device identifiers, or
            similar technologies to serve ads based on your visits to this and other websites. Google&apos;s use
            of advertising cookies enables it and its partners to serve ads based on your visit to this site
            and/or other sites on the Internet. You can opt out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-dark hover:underline"
            >
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-dark hover:underline"
            >
              www.aboutads.info/choices
            </a>
            . Where required by law (e.g. for visitors in the EU/UK), we display a consent banner before loading
            personalized ads or non-essential analytics.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">4. Analytics</h2>
          <p>
            We use privacy-respecting analytics (such as Google Analytics and/or Vercel/Cloudflare Web Analytics)
            to understand aggregate traffic patterns — which pages are visited, how long, and from what general
            region — so we can improve the tools. This data is aggregated and is not linked to the content of
            anything you type into a tool or upload for analysis.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">5. Cookies and Local Storage</h2>
          <p>
            Besides advertising/analytics cookies described above, the toolkit may store simple preferences
            (such as your last selected university) in your browser&apos;s local storage for convenience. This
            stays on your device and is not synced to our servers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink mb-3">6. Contact</h2>
          <p>
            Questions about this policy can be sent to the contact address listed in the site footer once
            published.
          </p>
        </section>

        <section className="border-t border-border-strong pt-8 mt-12 text-center text-xs text-body">
          Last updated: July 2026.
        </section>
      </div>
    </div>
  );
}
