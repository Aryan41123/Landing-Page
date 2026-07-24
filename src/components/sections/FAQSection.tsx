"use client";

// FAQ Section — Category tabs + accordion
// Matches enterprise.accredian.com FAQ section

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const categories = ["About the Course", "About the Delivery", "Miscellaneous"];

const faqsByCategory: Record<string, { q: string; a: string }[]> = {
  "About the Course": [
    {
      q: "What types of corporate training programs does Accredian offer?",
      a: "Accredian offers a wide range of corporate training programs including Product Management, Data Science, AI & Machine Learning, Leadership Development, Digital Transformation, and more — all tailored to enterprise needs.",
    },
    {
      q: "What domain specializations are available?",
      a: "We cover 9+ domains: Product & Innovation, Gen-AI Mastery, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, Fintech, Deep Tech, and Compliance & Risk.",
    },
  
  ],
  "About the Delivery": [
    {
      q: "Can the courses be customized for specific industries or teams?",
      a: "Yes, our programs are highly customizable to address the unique challenges and requirements of your specific industry or team structure.",
    },
    {
      q: "Who are the instructors for these programs?",
      a: "Our instructors are industry veterans and subject matter experts with years of practical experience in leading global organizations.",
    },
    {
      q: "What formats are the programs delivered in?",
      a: "We offer fully flexible delivery: instructor-led online (live), in-person at your premises, and hybrid formats to suit your team's geography and schedule.",
    },
  ],
  "Miscellaneous": [
    {
      q: "What is the ideal team size for corporate training?",
      a: "We accommodate teams of all sizes, from small cohorts of 10-15 professionals to large-scale enterprise rollouts of 500+ employees.",
    },
    {
      q: "How do we get started with Accredian?",
      a: "Get started with Accredian by contacting us or requesting a quote on our website. Our team will guide you through the process—from skill gap analysis to a custom program tailored to your needs.",
    },
  ],
};

export function FAQSection() {
  const [activeCategory, setActiveCategory] = useState("Miscellaneous");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = faqsByCategory[activeCategory] ?? [];

  return (
    <section id="faq" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Headline */}
        <h2 
          className="text-left text-3xl md:text-[2.5rem] font-bold text-gray-900 mb-12"
          style={{ fontFamily: "'Circular Std', sans-serif" }}
        >
          Frequently Asked <span className="text-[#1a73e8]">Questions</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-12 md:gap-24">
          {/* Left: Category tabs */}
          <div className="md:w-[260px] shrink-0 flex flex-col gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                className={`text-center px-6 py-4 rounded-md border text-[15px] font-bold transition-all duration-200
                  ${activeCategory === cat
                    ? "border-transparent text-[#1a73e8] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
                    : "border-gray-200 text-gray-500 bg-white hover:text-[#1a73e8]"
                  }`}
                style={{ fontFamily: "'Circular Std', sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right: Accordion */}
          <div className="md:w-[75%] flex flex-col pt-2">
            <div className="flex flex-col gap-8 mb-12">
              {faqs.map((faq, i) => (
                <div key={i}>
                  <button
                    className="w-full flex items-start justify-between text-left group gap-4"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    <span
                      className={`font-bold text-[15px] transition-colors ${openIndex === i ? 'text-[#1a73e8]' : 'text-gray-900 group-hover:text-[#1a73e8]'}`}
                      style={{ fontFamily: "'Circular Std', sans-serif" }}
                    >
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 mt-0.5 ${openIndex === i ? "rotate-180 text-gray-500" : "text-gray-400"}`}
                    />
                  </button>
                  {openIndex === i && (
                    <div className="mt-4">
                      <p
                        className="text-gray-600 text-[15px] leading-relaxed"
                        style={{ fontFamily: "'Circular Std', sans-serif" }}
                      >
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enquire Now Button Centered in the Entire Section */}
        <div className="flex justify-center mt-12 w-full">
          <button
            className="bg-[#1a73e8] hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-md shadow-sm transition-colors text-[15px]"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            Enquire Now
          </button>
        </div>
      </div>
    </section>
  );
}
