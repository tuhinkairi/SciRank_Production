import React from "react";

const reasons = [
  {
    title: "Providing real-time citation tracking",
  },
  {
    title: "Applying AI-driven impact scoring",
  },
  {
    title: "Monitoring ethical publishing standards",
  },
  {
    title: "Evaluating open-access compliance",
  },
  {
    title: "Detecting predatory publishing risks",
  },
  {
    title: "Measuring global research influence",
  },
];

export default function WhySciRank() {
  return (
    <section className="bg-[#F0F4F8] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-syne text-[26px] md:text-[28px] lg:text-[31px] font-semibold text-[#0F172A] mb-4 md:mb-6 leading-tight">
            Why SciRank Analytics?
          </h2>
          <p className="font-syne text-[14px] md:text-[15px] lg:text-[15.3px] leading-[26px] md:leading-[28px] lg:leading-[29px] text-[#64748B] max-w-[770px] mx-auto">
            Traditional journal ranking systems rely heavily on static citation-based metrics. SciRank Analytics transforms journal evaluation by:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-[1200px] mx-auto">
          {reasons.map((reason, idx) => (
            <div 
              key={idx}
              className="bg-white p-5 md:p-6 rounded-[12px] shadow-sm flex items-center gap-4 group hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#E6F6F4] flex items-center justify-center flex-shrink-0">
                <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-secondary flex items-center justify-center">
                  <svg width="18" height="18" md-width="20" md-height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 13L9 17L19 7" stroke="#16A085" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <span className="font-syne font-semibold text-[13px] md:text-[13.6px] leading-[20px] md:leading-[22px] text-[#0F172A] break-words">
                {reason.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
