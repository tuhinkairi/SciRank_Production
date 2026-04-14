import React from "react";
import Image from "next/image";

const points = [
  "Open data sharing",
  "Reproducibility standards",
  "Transparent peer review",
  "Responsible research metrics"
];

export default function OpenScience() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-32">
          {/* IMAGE */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="relative w-full aspect-square max-w-[300px] md:max-w-[400px] lg:max-w-[500px] mx-auto">
               <Image 
                src="/Images/Home/open-science-collaboration.png"
                alt="Open Science"
                fill
                className="object-contain"
               />
            </div>
          </div>

          {/* CONTENT */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 text-center lg:text-left">
            <h2 className="font-syne text-[32px] md:text-[42px] lg:text-[50px] leading-[40px] md:leading-[52px] lg:leading-[60px] text-black mb-6 md:mb-12 max-w-[600px] mx-auto lg:mx-0">
              Built for the Future of Open Science
            </h2>
            <p className="font-syne text-[18px] md:text-[24px] lg:text-[30px] leading-[32px] md:leading-[42px] lg:leading-[50px] text-black/60 mb-8 md:mb-12 max-w-[650px] mx-auto lg:mx-0">
              SciRank Analytics aligns with global open science initiatives and supports:
            </p>

            <ul className="space-y-6 md:space-y-8 relative pl-6 inline-block lg:block text-left">
              {/* VERTICAL LINE */}
              <div className="absolute top-2 left-1 md:top-4 md:left-1 w-[1px] h-[calc(100%-16px)] md:h-[calc(100%-32px)] bg-black"></div>
              
              {points.map((point, idx) => (
                <li key={idx} className="flex items-center gap-4 md:gap-6 relative">
                  <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-black absolute -left-[24px]"></div>
                  <span className="font-syne text-[18px] md:text-[24px] lg:text-[30px] leading-[26px] md:leading-[40px] lg:leading-[30px] text-black">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM PARAGRAPH */}
        <div className="mt-16 md:mt-24 text-center lg:text-left">
          <p className="font-syne text-[18px] md:text-[24px] lg:text-[30px] leading-[32px] md:leading-[42px] lg:leading-[50px] text-black max-w-[1235px]">
            We provide a next-generation alternative to traditional impact factors, combining AI, machine learning, and open-access intelligence.
          </p>
        </div>

      </div>
    </section>
  );
}
