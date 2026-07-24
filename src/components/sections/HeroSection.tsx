"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const features = [
  { label: "Tailored Solutions", highlight: false },
  { label: "Industry Insights", highlight: false },
  { label: "Expert Guidance", highlight: false },
  { label: "Measurable Impact", highlight: false },
];

export function HeroSection() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="bg-white px-6 pt-5 pb-8">
      {/* Card wrapper */}
      <div className="w-full max-w-[1180px] mx-auto rounded-3xl bg-[#eff5ff] overflow-hidden shadow-[0px_15px_60px_-15px_rgba(0,0,0,0.1),_0px_4px_25px_rgba(0,0,0,0.05)]">
        {/* Inner container */}
        <div className="flex justify-between gap-8 px-8 md:px-12 md:flex-row flex-col-reverse">
          {/* Left Content */}
          <div
            className="flex-1 max-w-[780px] pb-14 pt-16 md:pt-24 md:text-left text-center self-start"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            <h1 className="text-slate-900 font-bold tracking-[-0.03em] mb-4 text-[1.75rem] sm:text-[2rem] md:text-[3rem] lg:text-[3.25rem] xl:text-[3.75rem] leading-[1.1] whitespace-normal md:whitespace-nowrap">
              Next-Gen <span className="text-blue-600">Expertise</span>{" "}
              <br className="hidden md:block" />
              For Your <span className="text-blue-600">Enterprise</span>
            </h1>

            <p className="text-black font-normal text-base md:text-xl leading-relaxed mb-6">
              Cultivate high-performance
              <br className="hidden md:block" />
              teams through expert learning.
            </p>

            {/* Feature badges */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-4 mb-8 md:justify-start justify-center place-items-center sm:place-items-start">
              {features.map((f) => (
                <span
                  key={f.label}
                  className="inline-flex items-center gap-1.5"
                >
                  <CheckCircle2
                    size={16}
                    strokeWidth={2.5}
                    className="text-green-500 shrink-0"
                  />
                  <span
                    className={
                      f.highlight
                        ? "text-xs font-semibold bg-blue-600 text-white px-2.5 py-0.5 rounded"
                        : "text-md font-normal text-black"
                    }
                  >
                    {f.label}
                  </span>
                </span>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={scrollToContact}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 active:translate-y-0 hover:-translate-y-px text-white font-bold text-sm px-8 py-3.5 rounded-lg shadow-[0_4px_14px_rgba(26,86,219,0.35)] hover:shadow-[0_6px_20px_rgba(26,86,219,0.45)] transition-all duration-200 cursor-pointer tracking-wide"
            >
              Enquire Now
            </button>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative min-h-[400px] mt-6 md:mt-10">
            <Image
              src="/corporate-big-hero-v4.webp"
              alt="Enterprise professionals"
              fill
              className="object-contain object-[center_bottom] md:object-[right_bottom] scale-[1.10] origin-bottom"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
