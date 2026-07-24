"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const segmentations = [
  {
    title: "Program Specific",
    desc: "Certificate, Executive, Post Graduate Certificate",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Industry Specific",
    desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Topic Specific",
    desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Level Specific",
    desc: "Senior Leadership, Mid-Career Professionals, Freshers",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=600&auto=format&fit=crop",
  },
];

export function CourseSegmentationSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth * 0.85; // Roughly the width of a card on mobile
      scrollRef.current.scrollTo({
        left: index * scrollAmount,
        behavior: "smooth"
      });
      setActiveIndex(index);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const scrollAmount = window.innerWidth * 0.85;
    const newIndex = Math.round(scrollLeft / scrollAmount);
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  };

  return (
    <section className="bg-white py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            Tailored <span className="text-blue-600">Course Segmentation</span>
          </h2>
          <p className="text-gray-600 text-base" style={{ fontFamily: "'Circular Std', sans-serif" }}>
            Explore <span className="text-blue-500">Custom-fit Courses</span> Designed to Address Every Professional Focus
          </p>
        </div>

        {/* Cards Grid / Mobile Carousel */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-4 sm:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {segmentations.map((item, i) => (
            <div
              key={i}
              className="w-[85vw] sm:w-auto shrink-0 snap-center bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-6 text-center flex flex-col flex-grow">
                <h3
                  className="text-lg md:text-xl font-bold text-blue-600 mb-2"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-gray-600 text-sm leading-relaxed"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Navigation Dots */}
        <div className="flex sm:hidden justify-center gap-2 mt-4">
          {segmentations.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === i ? "bg-blue-600 w-6" : "bg-blue-200 hover:bg-blue-300"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
