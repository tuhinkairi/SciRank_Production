"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 pt-16 md:pt-20 pb-12 md:pb-16">
        
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-0">
          
          {/* LEFT: DESCRIPTION */}
          <div className="w-full lg:w-[45%] xl:w-[584px]">
            <p className="font-poppins text-sm md:text-base leading-[24px] md:leading-[26px] text-white opacity-90">
              SciRank Analytics is an AI-powered journal evaluation platform providing transparent, real-time academic journal assessment based on citation impact, editorial quality, indexing compliance, global reach, and publishing integrity. We deliver dynamic, data-driven performance insights for publishers, editors, institutions, and researchers worldwide.
            </p>
          </div>

          {/* VERTICAL DIVIDER */}
          <div className="hidden lg:block w-[1px] h-[250px] bg-white/30 mx-12 xl:mx-24"></div>

          {/* RIGHT: LINKS */}
          <div className="flex-1 w-full mt-10 lg:mt-0">
            <h3 className="font-roboto font-medium text-lg md:text-xl mb-6 border-b border-white/10 pb-4 lg:border-none lg:pb-0">Quick Links</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-20">
              <ul className="space-y-3 md:space-y-4">
                <li><Link href="/" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">Home</Link></li>
                <li><Link href="/about" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">About Us</Link></li>
                <li><Link href="/methodology" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">Methodology</Link></li>
                <li><Link href="/ai-model" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">AI Scoring Model</Link></li>
                <li><Link href="/request" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">Request Evaluation</Link></li>
              </ul>
              
              <ul className="space-y-3 md:space-y-4">
                <li><Link href="/sample" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">View Sample Report</Link></li>
                <li><Link href="/directory" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">Evaluated Journals Directory</Link></li>
                <li><Link href="/api" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">API Documentation</Link></li>
                <li><Link href="/faq" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">Frequently Asked Questions</Link></li>
                <li><Link href="/contact" className="font-roboto font-normal text-sm md:text-base hover:text-white/60 transition-colors opacity-90">Contact Us</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* HORIZONTAL DIVIDER */}
        <div className="w-full h-[1px] bg-[#E4E4E7]/20 my-10 md:my-12"></div>

        {/* BOTTOM SECTION */}
        <div className="text-center space-y-4 md:space-y-6">
          <p className="font-jakarta text-[12px] md:text-[14px] font-normal leading-relaxed opacity-70">
            © 2026 SciRank Analytics. All Rights Reserved.
          </p>
          <div className="font-jakarta text-[12px] md:text-[14px] font-normal leading-[24px] md:leading-[32px] opacity-70 max-w-2xl mx-auto px-4">
            AI-Powered Journal Evaluation | Transparent Metrics | Ethical Publishing Intelligence <br className="hidden md:block"/>
            <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
              <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
              <span>|</span>
              <Link href="/terms" className="hover:underline">Terms & Conditions</Link>
              <span>|</span>
              <Link href="/disclaimer" className="hover:underline">Disclaimer</Link>
              <span>|</span>
              <Link href="/data" className="hover:underline">Data Usage Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}