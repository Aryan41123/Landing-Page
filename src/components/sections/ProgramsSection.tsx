// Domain Expertise — 3×3 icon grid
// Matches enterprise.accredian.com "Our Domain Expertise" section

import {
  Lightbulb,
  Brain,
  Users,
  BarChart2,
  Settings,
  Globe,
  Banknote,
  Cpu,
  ShieldCheck,
} from "lucide-react";

const domains = [
  { icon: <Lightbulb className="w-10 h-10 md:w-14 md:h-14 text-blue-600" />, label: "Product & Innovation Hub" },
  { icon: <Brain className="w-10 h-10 md:w-14 md:h-14 text-blue-600" />, label: "Gen-AI Mastery" },
  { icon: <Users className="w-10 h-10 md:w-14 md:h-14 text-blue-600" />, label: "Leadership Elevation" },
  { icon: <BarChart2 className="w-10 h-10 md:w-14 md:h-14 text-blue-600" />, label: "Tech & Data Insights" },
  { icon: <Settings className="w-10 h-10 md:w-14 md:h-14 text-blue-600" />, label: "Operations Excellence" },
  { icon: <Globe className="w-10 h-10 md:w-14 md:h-14 text-blue-600" />, label: "Digital Enterprise" },
  { icon: <Banknote className="w-10 h-10 md:w-14 md:h-14 text-blue-600" />, label: "Fintech Innovation Lab" },
];

export function ProgramsSection() {
  return (
    <section id="cat" className="bg-white py-16">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            Our <span className="text-blue-600">Domain Expertise</span>
          </h2>
          <p className="text-gray-600 text-base" style={{ fontFamily: "'Circular Std', sans-serif" }}>
            <span className="text-blue-500">Specialized Programs</span> Designed to Fuel Innovation
          </p>
        </div>

        {/* Flex layout for perfect centering on all screen sizes */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-5 lg:gap-6 max-w-[1000px] mx-auto">
          {domains.map((domain, i) => (
            <div
              key={i}
              className="w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.85rem)] lg:w-[calc(33.333%-1rem)] flex flex-col items-center justify-center gap-3 md:gap-4 bg-white border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)] rounded-xl py-5 px-3 md:py-8 md:px-6 hover:shadow-md hover:border-blue-200 transition-all duration-200 cursor-pointer group"
            >
              <div className="group-hover:scale-110 transition-transform duration-200">
                {domain.icon}
              </div>
              <p
                className="text-gray-900 font-bold text-xs sm:text-sm md:text-[15px] text-center"
                style={{ fontFamily: "'Circular Std', sans-serif" }}
              >
                {domain.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
