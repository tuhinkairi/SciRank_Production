import React from "react";
import Image from "next/image";

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#F39C12]/10 to-[#16A085]/10 py-16 md:py-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 relative z-10 flex flex-col lg:flex-row items-center gap-12 md:gap-20">
        
        {/* CONTENT */}
        <div className="w-full lg:w-2/3 text-center lg:text-left">
          <h2 className="font-syne text-[28px] md:text-[32px] lg:text-[36px] font-semibold text-black mb-6 md:mb-8 leading-tight">
            Start Your Journal Evaluation Today
          </h2>
          <p className="font-lexend text-[14px] md:text-[15px] lg:text-[16px] leading-[26px] md:leading-[30px] lg:leading-[32px] text-black/80 max-w-[706px] mb-10 md:mb-12 mx-auto lg:mx-0">
            Empower your journal with intelligent insights, measurable performance indicators, and ethical transparency. SciRank Analytics – Where Artificial Intelligence Meets Research Excellence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-8">
            <button className="w-full sm:w-auto bg-accent text-white font-syne font-semibold text-base py-4 md:py-5 px-8 md:px-10 rounded-full hover:shadow-lg transition-all active:scale-95">
              Request Evaluation
            </button>
            <button className="w-full sm:w-auto bg-accent/10 text-secondary font-syne font-semibold text-base py-4 md:py-5 px-8 md:px-10 rounded-full hover:bg-accent/20 transition-all active:scale-95">
              View Sample Report
            </button>
            <button className="mt-4 sm:mt-0 text-secondary font-syne font-semibold text-base flex items-center gap-2 hover:underline active:scale-95">
              Partner with Us →
            </button>
          </div>
        </div>

        {/* IMAGE */}
        <div className="w-full lg:w-1/3 flex justify-center">
           <div className="relative w-full aspect-square max-w-[300px] md:max-w-[400px] lg:max-w-[450px]">
             <Image 
               src="/Images/Home/contact-illustration.png"
               alt="Contact"
               fill
               className="object-contain"
             />
           </div>
        </div>

      </div>
    </section>
  );
}
