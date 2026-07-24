"use client";

import { useState, useRef } from "react";
import Image from "next/image";

const testimonialPages = [
  [
    {
      imageSrc: "/adp.svg",
      quote:
        "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
    },
    {
      imageSrc: "/bayer.svg",
      quote:
        "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
    },
  ],
  [
    {
      imageSrc: "/ibm.png",
      quote:
        "The programs were structured, insightful, and delivered by true industry experts. Accredian's approach to enterprise learning is truly world-class and has significantly upskilled our product teams.",
    },
    {
      imageSrc: "/hcl.png",
      quote:
        "Partnering with Accredian was one of the best decisions we made for our workforce development. The customized curriculum was spot-on and the outcomes exceeded our expectations.",
    },
  ],
];

const allTestimonials = testimonialPages.flat();

export function TestimonialsSection() {
  // Desktop state
  const [page, setPage] = useState(0);
  const current = testimonialPages[page];

  // Mobile state
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  const scrollToMobileIndex = (index: number) => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth * 0.85; // Roughly the width of a card on mobile
      scrollRef.current.scrollTo({
        left: index * scrollAmount,
        behavior: "smooth"
      });
      setMobileActiveIndex(index);
    }
  };

  const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const scrollAmount = window.innerWidth * 0.85;
    const newIndex = Math.round(scrollLeft / scrollAmount);
    if (newIndex !== mobileActiveIndex) {
      setMobileActiveIndex(newIndex);
    }
  };

  return (
    <section id="testimonials" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            Testimonials from <span className="text-[#1a73e8]">Our Partners</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-[15px]" style={{ fontFamily: "'Circular Std', sans-serif" }}>
            What <span className="text-[#1a73e8]">Our Clients</span> Are Saying
          </p>
        </div>

        {/* --- DESKTOP VIEW --- */}
        <div className="hidden md:block">
          <div className="grid grid-cols-2 gap-6 mb-8">
            {current.map((t, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-6 h-10 flex items-center">
                  <Image
                    src={t.imageSrc}
                    alt="Partner Logo"
                    width={120}
                    height={40}
                    className="object-contain h-full w-auto max-w-[100px]"
                  />
                </div>
                <p
                  className="text-gray-600 text-[15px] leading-relaxed"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  "{t.quote}"
                </p>
              </div>
            ))}
          </div>
          {/* Desktop Pagination dots */}
          <div className="flex justify-center gap-2">
            {testimonialPages.map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                  page === i ? "bg-[#1a73e8] w-6" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* --- MOBILE VIEW (CAROUSEL) --- */}
        <div className="block md:hidden">
          <div 
            ref={scrollRef}
            onScroll={handleMobileScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {allTestimonials.map((t, i) => (
              <div
                key={i}
                className="w-[85vw] shrink-0 snap-center bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col"
              >
                <div className="mb-5 h-8 flex items-center">
                  <Image
                    src={t.imageSrc}
                    alt="Partner Logo"
                    width={100}
                    height={32}
                    className="object-contain h-full w-auto max-w-[90px]"
                  />
                </div>
                <p
                  className="text-gray-600 text-[14px] leading-relaxed"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  "{t.quote}"
                </p>
              </div>
            ))}
          </div>
          {/* Mobile Navigation Dots */}
          <div className="flex justify-center gap-2 mt-2">
            {allTestimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToMobileIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  mobileActiveIndex === i ? "bg-[#1a73e8] w-6" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
