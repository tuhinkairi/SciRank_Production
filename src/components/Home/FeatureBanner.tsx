import Image from "next/image";

export default function FeatureBanner() {
  return (
    <section className="relative w-full lg:min-h-[423px] h-auto bg-[#F39C12] overflow-visible py-16 lg:py-0">
      {/* INNER 1440px CONTAINER (Max width for responsiveness) */}
      <div className="relative w-full max-w-[1440px] h-full mx-auto px-6 md:px-12 lg:px-0">
        
        <div className="flex flex-col lg:block h-full">
          
          {/* PHONES CONTAINER (FOR MOBILE) */}
          <div className="order-3 mt-12 lg:mt-0 flex justify-center gap-4 lg:contents">
            {/* LARGE PHONE */}
            <div 
              className="relative lg:absolute z-20 w-[180px] h-[300px] md:w-[240px] md:h-[400px] lg:w-[289px] lg:h-[487px] lg:left-[438px] lg:-top-[64px]"
            >
              <div className="relative w-full h-full rounded-t-[40px] overflow-hidden bg-transparent">
                <Image 
                  src="/Images/Home/large-phone.png"
                  alt="Large Mobile"
                  fill
                  className="object-cover object-top bg-transparent"
                  priority
                />
              </div>
            </div>

            {/* SMALL PHONE */}
            <div 
              className="relative lg:absolute z-10 w-[150px] h-[200px] md:w-[200px] md:h-[250px] lg:w-[253px] lg:h-[311px] lg:left-[154px] lg:top-[112px]"
            >
              <div className="relative w-full h-full rounded-t-[40px] overflow-hidden bg-transparent">
                <Image 
                  src="/Images/Home/small-mobile.png"
                  alt="Small Mobile"
                  fill
                  className="object-cover object-top bg-transparent"
                  priority
                />
              </div>
            </div>
          </div>

          {/* HEADING */}
          <h2 
            className="order-1 lg:absolute font-syne font-normal text-[28px] md:text-[30px] lg:text-[32px] leading-[40px] md:leading-[45px] lg:leading-[50px] text-center text-black lg:w-[525px] lg:h-[106px] lg:left-[calc(50%-525px/2+316.5px)] lg:top-[46px] mb-6 lg:mb-0"
          >
            Redefining Academic Journal Metrics with Artificial Intelligence
          </h2>

          {/* PARAGRAPH */}
          <p 
            className="order-2 lg:absolute font-syne font-normal text-[14px] md:text-[15px] lg:text-[16px] leading-[26px] md:leading-[28px] lg:leading-[30px] text-center text-black/60 lg:w-[537px] lg:h-[215px] lg:left-[calc(50%-537px/2+316.5px)] lg:top-[162px]"
          >
            Moving beyond traditional metrics like Impact Factor, SciRank integrates citation impact, research influence, editorial quality, ethical compliance, and publishing performance into a comprehensive dynamic ranking system. Whether you're a publisher, editor, researcher, librarian, or indexing body, SciRank Analytics delivers actionable insights to measure, improve, and benchmark journal performance.
          </p>

        </div>
      </div>
    </section>
  );
}
