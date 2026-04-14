import React from "react";

const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
    <circle cx="12" cy="12" r="10" fill="#16A085" fillOpacity="0.1" />
    <circle cx="12" cy="12" r="9" stroke="#16A085" strokeWidth="2" />
    <path d="M8 12.5L10.5 15L16 9" stroke="#16A085" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CategoryBox = ({ title, items, bg = "bg-[#F9FAFB]" }: { title: string, items: string[], bg?: string }) => (
  <div className={`${bg} rounded-[20px] p-6 md:p-10 shadow-sm border border-gray-50/50`}>
    <h4 className="font-syne font-bold text-[13px] md:text-[14px] leading-[20px] text-[#16A085] mb-6 uppercase tracking-wider">{title}</h4>
    <ul className="space-y-4 md:space-y-5">
      {items.map((item, idx) => (
        <li key={idx} className="flex gap-3 md:gap-4 items-start">
          <CheckIcon />
          <span className="font-syne font-normal text-[13px] md:text-[14px] leading-[20px] md:leading-[22px] text-[#64748B]">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ModuleHeader = ({ id, title, desc }: { id: string, title: string, desc: string }) => (
  <div className="mb-8 md:mb-10 w-full">
    <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
      <span className="font-syne font-bold text-[14px] md:text-[15.3px] text-[#16A085]">{id}</span>
      <div className="flex-1 h-[1px] bg-[#E5E7EB]"></div>
    </div>
    <div className="flex gap-4 items-start border-l-[4px] border-[#16A085] pl-4 md:pl-6">
      <div>
        <h3 className="font-syne text-[22px] md:text-[25px] lg:text-[28px] font-bold text-[#0F172A] mb-2 leading-tight">
          {title}
        </h3>
        <p className="font-syne text-[14px] md:text-[15px] lg:text-[15.3px] leading-[24px] md:leading-[28px] text-[#64748B]">
          {desc}
        </p>
      </div>
    </div>
  </div>
);

export default function EvaluationFrameworks() {
  return (
    <div className="bg-white overflow-x-hidden pt-12 md:pt-20">
      
      {/* GLOBAL HEADER */}
      <div className="text-center max-w-[960px] mx-auto mb-16 md:mb-20 px-4 md:px-6">
        <h2 className="font-syne text-[26px] md:text-[29px] lg:text-[32px] font-bold text-[#0F172A] mb-4 md:mb-6 leading-tight">
          Core Evaluation Framework
        </h2>
        <p className="font-syne text-[14px] md:text-[15px] lg:text-[15.3px] leading-[24px] md:leading-[28px] text-[#64748B]">
          Our comprehensive dynamic ranking system integrates multiple dimensions of quality and impact.
        </p>
      </div>

      {/* ROW 1: 01 & 02 (WHITE BG) */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* MODULE 01 */}
            <div className="flex flex-col">
              <ModuleHeader 
                id="01"
                title="AI-Powered Citation Impact & Metrics"
                desc="We combine traditional and alternative metrics for a multidimensional impact score."
              />
              <div className="space-y-6 md:space-y-8">
                <CategoryBox 
                  title="Citation-Based Metrics"
                  items={[
                    "Total Citations – Real-time citation tracking from open repositories and preprint servers",
                    "Impact Factor Analysis – Two-year, 5-year and five-year (5-factor) drive citation data calculations",
                    "h-index Evaluation – Measures productivity and sustained citation impact",
                    "Field-normalized Impact Scores – AI-adjusted ranking measures discipline-appropriate benchmarks"
                  ]}
                />
                <CategoryBox 
                  title="Altmetrics Integration"
                  items={[
                    "Policy citations",
                    "Media mentions",
                    "Social and public engagement",
                    "Cross-disciplinary citations"
                  ]}
                />
              </div>
            </div>

            {/* MODULE 02 */}
            <div className="flex flex-col">
              <ModuleHeader 
                id="02"
                title="Journal Quality & Editorial Standards"
                desc="SciRank evaluates the integrity and rigor of editorial processes."
              />
              <div className="space-y-6 md:space-y-8">
                <CategoryBox 
                  title="Editorial Assessment"
                  items={[
                    "AI-assisted peer review transparency analysis",
                    "Editorial board diversity & institutional reputation",
                    "Review cycle metrics"
                  ]}
                />
                <CategoryBox 
                  title="Ethics & Compliance Monitoring"
                  items={[
                    "Compliance with Committee on Publication Ethics (COPE)",
                    "Alignment with Plan S",
                    "Adherence to FAIR data principles",
                    "Retraction transparency & correction tracking",
                    "Automated predatory risk indicators"
                  ]}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ROW 2: 03 & 04 (GRAY BG) */}
      <section className="bg-[#F8FAFC] py-16 md:py-24 border-y border-gray-100">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* MODULE 03 */}
            <div className="flex flex-col">
              <ModuleHeader 
                id="03"
                title="Indexing & Discoverability Analysis"
                desc="Visibility determines journal credibility and global reach."
              />
              <div className="space-y-6 md:space-y-8">
                <CategoryBox 
                  bg="bg-white"
                  title="SciRank Validates:"
                  items={[
                    "DOI assignment integrity",
                    "OAI integration",
                    "Structured data & machine-readable metadata",
                    "Open Access licensing clarity (Creative Commons)"
                  ]}
                />
                <CategoryBox 
                  bg="bg-white"
                  title="Indexing Compatibility Assessment"
                  items={[
                    "In-driver interoperability analysis with Web of Science",
                    "Scopus",
                    "PubMed",
                    "Directory of Open Access Journals (DOAJ)"
                  ]}
                />
              </div>
            </div>

            {/* MODULE 04 */}
            <div className="flex flex-col">
              <ModuleHeader 
                id="04"
                title="Research Influence & Global Reach"
                desc="Impact goes beyond citations."
              />
              <div className="bg-white rounded-[20px] p-6 md:p-10 shadow-sm border border-gray-50/50 flex flex-col">
                <h4 className="font-syne font-bold text-[13px] md:text-[14px] leading-[20px] text-[#16A085] mb-6 uppercase tracking-wider">SciRank evaluates</h4>
                <ul className="space-y-4 md:space-y-5 mb-8 md:mb-10">
                  {[
                    "International authorship diversity",
                    "Editorial board geographical distribution",
                    "Institutional representation",
                    "Cross-disciplinary collaboration score",
                    "Public and societal engagement impact"
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3 md:gap-4 items-start">
                      <CheckIcon />
                      <span className="font-syne font-normal text-[13px] md:text-[14px] leading-[20px] md:leading-[22px] text-[#64748B]">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-syne font-normal text-[13px] md:text-[14px] leading-[20px] md:leading-[22px] text-[#64748B]">
                  We measure both academic influence and real-world impact, offering a more holistic research influence score.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ROW 3: 05 & SCORE CARD (WHITE BG) */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            {/* MODULE 05 */}
            <div className="flex flex-col">
              <ModuleHeader 
                id="05"
                title="Publishing Integrity & Performance Monitoring"
                desc="Publishing performance is a critical quality indicator."
              />
              <div className="space-y-6 md:space-y-8">
                <CategoryBox 
                  title="Performance Indicators"
                  items={[
                    "Publication frequency & regularity",
                    "Average review time",
                    "Acceptance & rejection rate analysis",
                    "Issue timeliness score"
                  ]}
                />
                <CategoryBox 
                  title="Integrity & Risk Detection"
                  items={[
                    "AI-based predatory journal detection",
                    "Plagiarism monitoring (Turnitin/iThenticate compatible indicators)",
                    "Retraction pattern analysis",
                    "Open science & data-sharing compliance"
                  ]}
                />
              </div>
            </div>

            {/* COMPREHENSIVE SCORE CARD */}
            <div className="bg-[#F9FAFB] rounded-[24px] p-6 sm:p-10 lg:p-12 shadow-sm border border-gray-100 mt-12 lg:mt-0 lg:ml-auto w-full max-w-[550px]">
               <div className="mb-10 md:mb-12">
                 <h4 className="font-syne font-bold text-[13px] md:text-[14px] text-[#16A085] mb-2 uppercase tracking-tighter">Category</h4>
                 <h3 className="font-syne text-[18px] md:text-[20px] lg:text-[22px] font-bold text-[#0F172A] mb-6 md:mb-8">Comprehensive SciRank Score Components</h3>
                 <p className="font-syne text-[13px] md:text-[14px] text-[#64748B] italic mb-6 md:mb-8">SciRank’s unified Journal Performance Score includes:</p>
                 <ul className="space-y-4 md:space-y-6">
                   {["Citation Impact", "Editorial Quality", "Indexing & Metadata", "Global Influence", "Publishing Performance"].map((item, idx) => (
                     <li key={idx} className="flex gap-3 md:gap-4 items-center">
                       <CheckIcon />
                       <span className="font-syne font-bold text-[14px] md:text-[15px] lg:text-[16px] text-[#64748B]">{item}</span>
                     </li>
                   ))}
                 </ul>
               </div>

               <div className="border-t border-gray-200 pt-8 md:pt-10">
                 <h4 className="font-syne font-bold text-[13px] md:text-[14px] text-[#16A085] mb-6 md:mb-8 uppercase tracking-widest">Weight Factors</h4>
                 <ul className="space-y-4 md:space-y-6">
                   {[
                     "Total citations, h-index, normalized impact",
                     "Peer review transparency, ethics compliance",
                     "Database inclusion, DOI, ORCID validation",
                     "Diversity, interdisciplinarity, engagement",
                     "Timeliness, selectivity, integrity"
                   ].map((item, idx) => (
                     <li key={idx} className="flex gap-3 md:gap-4 items-start">
                       <CheckIcon />
                       <span className="font-syne text-[13px] md:text-[14px] leading-[20px] md:leading-[22px] text-[#64748B]">{item}</span>
                     </li>
                   ))}
                 </ul>
               </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
