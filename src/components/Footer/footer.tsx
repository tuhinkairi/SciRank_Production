"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      {/* Top Section */}
      <div className="max-w-8xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10 border-b border-white/20">
        
        {/* Left Content */}
        <div className="md:col-span-1 text-sm leading-relaxed">
          <p>
            SciRank Analytics is an AI-powered journal evaluation platform
            providing transparent, real-time academic journal assessment based
            on citation impact, editorial quality, indexing compliance, global
            reach, and publishing integrity.
          </p>
          <p className="mt-4">
            We deliver dynamic, data-driven performance insights for publishers,
            editors, institutions, and researchers worldwide.
          </p>
        </div>

        {/* Divider (Desktop only) */}
        <div className="hidden md:block border-l border-white/20"></div>

        {/* Links Section */}
        <div className="grid grid-cols-2 gap-8">
          
          {/* Column 1 */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/methodology">Methodology</Link></li>
              <li><Link href="/ai-model">AI Scoring Model</Link></li>
              <li><Link href="/request">Request Evaluation</Link></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="mt-8 md:mt-10">
            <ul className="space-y-2 text-sm">
              <li><Link href="/sample-report">View Sample Report</Link></li>
              <li><Link href="/journals">Evaluated Journals Directory</Link></li>
              <li><Link href="/api">API Documentation</Link></li>
              <li><Link href="/faq">Frequently Asked Questions</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-xs py-6 px-4 space-y-2">
        <p>© 2026 SciRank Analytics. All Rights Reserved.</p>

        <p className="opacity-90">
          AI-Powered Journal Evaluation | Transparent Metrics | Ethical
          Publishing Intelligence Privacy Policy |
        </p>

        <p className="opacity-90">
          Terms & Conditions | Disclaimer | Data Usage Policy
        </p>
      </div>
    </footer>
  );
}