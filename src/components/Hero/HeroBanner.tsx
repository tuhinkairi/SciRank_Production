"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import ButtonsRounded from "../Others/ButtonsRounded";

export default function HeroBanner() {
  const router = useRouter();

  return (
    <section className="pl-28 py-12 md:py-16">
      <div className="flex flex-wrap gap-10 items-center ">

        {/* LEFT CONTENT */}
        <div className="flex-1">
          {/* Toggle */}
          <div className="flex items-center gap-6 mb-6 font-semibold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="toggle" className="accent-secondary" defaultChecked />
              Journals
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="toggle" className="accent-secondary" />
              Articles
            </label>
          </div>

          {/* Search Bar */}
          <div className=" flex flex-col md:flex-row items-center gap-4 mb-6 ">
            <div className="grid grid-cols-4 flex-col md:flex-row flex-1 items-center bg-white rounded-full shadow-sm overflow-hidden border border-gray-300 ">
              <input
                type="text"
                placeholder="Search..."
                className="col-span-2 px-4 py-3 outline-none"
              />
              <div className="px-4 py-3 text-sm outline-none border-l border-l-gray-300 text-gray-500 font-semibold h-full">
                <select className="w-full">
                  <option>Country</option>
                </select>
              </div>
              <div className="px-4 py-3 text-sm outline-none border-l border-l-gray-300 text-gray-500 font-semibold h-full">
                <select className="w-full">
                  <option>Subject</option>
                </select>
              </div>
            </div>
            <ButtonsRounded onClick={() => router.push("/signup")}>
              search
            </ButtonsRounded>
          </div>

          {/* Heading */}
          <h1 className="text-2xl md:text-4xl lg:text-6xl font-semibold leading-snug mb-4">
            SciRank Analytics – AI-Powered Journal Evaluation & Ranking System
          </h1>

          {/* Subtext */}
          <p className="text-gray-600 text-sm md:text-base lg:text-xl mb-6 max-w-3xl">
            SciRank Analytics is an advanced AI-powered journal evaluation
            platform designed to provide transparent, real-time, and data-driven
            assessments of academic journals worldwide.
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end bg-red">
          <Image
            src="/Images/Home/banner.png"
            alt="Banner"
            width={900}
            height={800}
            className="w-full max-w-xl object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}