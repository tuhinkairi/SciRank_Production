import React from "react";

const benefits = [
  "Real-time AI-powered journal ranking",
  "Transparent evaluation methodology",
  "Field-normalized performance comparison",
  "Detection of predatory publishing risks",
  "Ethical publishing verification",
  "Open-access compliance monitoring"
];

export default function KeyBenefits() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20">
        
        <div className="flex items-center gap-4 md:gap-6 mb-12 md:mb-20">
           <div className="w-[2px] md:w-[3px] h-10 md:h-12 bg-secondary flex-shrink-0"></div>
           <h2 className="font-syne text-[28px] md:text-[34px] lg:text-[40px] font-normal text-black leading-tight">Key Benefits</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-y-12 gap-x-12 lg:gap-x-24">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-4 md:gap-6 group">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-b from-secondary to-primary flex items-center justify-center flex-shrink-0 shadow-md transform group-hover:scale-105 transition-transform duration-300">
                <span className="font-syne text-xl md:text-2xl font-normal text-white">{idx + 1}</span>
              </div>
              <span className="font-syne text-[18px] md:text-[22px] lg:text-[25px] leading-[26px] md:leading-[32px] lg:leading-[35px] text-black w-full break-words">
                {benefit}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
