import React from "react";

const audiences = [
  "Academic Publishers",
  "Journal Editors",
  "University Libraries",
  "Research Institutions",
  "Funding Agencies",
  "Policy Makers",
  "Authors selecting high-quality journals"
];

export default function WhoShouldUse() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="bg-secondary rounded-[20px] p-8 md:p-12 lg:p-24 relative overflow-hidden">
          
          {/* DECORATIVE ARC */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] border-[1px] border-white/20 rounded-t-full hidden lg:block"></div>

          <div className="text-center relative z-10 mb-12 md:mb-20">
            <h2 className="font-syne text-[28px] md:text-[38px] lg:text-[48px] font-normal text-white mb-6 md:mb-8 leading-tight">
              Who Should Use SciRank Analytics?
            </h2>
            <p className="font-lexend font-light text-[16px] md:text-[18px] lg:text-[20px] leading-[26px] md:leading-[30px] text-white/80 max-w-[735px] mx-auto">
              Empowering the entire academic publishing ecosystem with data-driven insights.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 relative z-10 px-2 lg:px-0">
            {audiences.map((audience, idx) => (
              <div 
                key={idx}
                className="bg-[#F9F9F9] px-6 py-6 md:px-10 md:py-8 rounded-[20px] shadow-sm hover:shadow-md transition-shadow w-full sm:w-[calc(50%-12px)] md:w-auto md:min-w-[245px] lg:max-w-[280px] flex items-center justify-center text-center"
              >
                <span className="font-lexend font-light text-[14px] md:text-[16px] leading-[24px] md:leading-[30px] text-black italic">
                  {audience}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
