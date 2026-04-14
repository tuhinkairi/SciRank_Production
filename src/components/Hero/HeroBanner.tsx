"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import ButtonsRounded from "../Others/ButtonsRounded";

export default function HeroBanner() {
  const router = useRouter();

  return (
    <section className="w-full py-8 md:py-16 lg:py-20 lg:pl-20 2xl:pl-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-0">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="w-full lg:flex-1 text-center lg:text-left order-2 lg:order-1">
            {/* Toggle */}
            <div className="flex items-center justify-center lg:justify-start gap-6 mb-8 font-semibold">
              <label className="flex items-center gap-2 cursor-pointer text-sm md:text-base">
                <input type="radio" name="toggle" className="accent-secondary h-4 w-4" defaultChecked />
                Journals
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm md:text-base">
                <input type="radio" name="toggle" className="accent-secondary h-4 w-4" />
                Articles
              </label>
            </div>

            {/* Search Bar */}
            <div className="w-full max-w-[800px] mx-auto lg:mx-0 flex flex-col md:flex-row items-stretch gap-4 mb-8 md:mb-10">
              <div className="flex-1 flex flex-col sm:flex-row items-stretch bg-white rounded-[12px] md:rounded-full shadow-sm overflow-hidden border border-gray-200">
                <input
                  type="text"
                  placeholder="Search journals, ISSN..."
                  className="flex-[2] px-6 py-4 outline-none text-sm md:text-base"
                />
                <div className="flex-1 px-4 py-4 text-sm outline-none border-t sm:border-t-0 sm:border-l border-gray-100 text-gray-500 font-semibold bg-gray-50/30">
                  <select className="w-full bg-transparent outline-none">
                    <option>All Countries</option>
                  </select>
                </div>
                <div className="flex-1 px-4 py-4 text-sm outline-none border-t sm:border-t-0 sm:border-l border-gray-100 text-gray-500 font-semibold bg-gray-50/30">
                  <select className="w-full bg-transparent outline-none">
                    <option>All Subjects</option>
                  </select>
                </div>
              </div>
              <ButtonsRounded onClick={() => router.push("/signup")} className="px-10 h-[52px] md:h-auto whitespace-nowrap">
                SEARCH
              </ButtonsRounded>
            </div>

            {/* Heading */}
            <h1 className="font-syne text-[28px] md:text-[42px] lg:text-[56px] xl:text-[62px] font-bold leading-tight md:leading-[1.2] lg:leading-[1.1] text-[#0F172A] mb-6">
              SciRank Analytics – AI-Powered Journal Evaluation & Ranking System
            </h1>

            {/* Subtext */}
            <p className="font-lexend text-[14px] md:text-[16px] lg:text-[18px] leading-[24px] md:leading-[28px] lg:leading-[32px] text-gray-500 mb-8 max-w-[700px] mx-auto lg:mx-0">
              Advanced AI-powered journal evaluation platform designed to provide transparent, real-time, and data-driven assessments of academic journals worldwide.
            </p>

          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full lg:w-[45%] xl:w-[50%] flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[400px] md:max-w-[600px] lg:max-w-none">
              <Image
                src="/Images/Home/banner.png"
                alt="Banner"
                width={900}
                height={800}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}