// How We Deliver Results — 3 numbered step cards
// Matches enterprise.accredian.com "How We Deliver Results That Matter?" section

import { BarChart2, Map, Package } from "lucide-react";

const steps = [
  {
    num: "1",
    icon: <BarChart2 className="w-8 h-8 text-white" strokeWidth={1.5} />,
    title: "Skill Gap Analysis",
    desc: "Assess team skill gaps and developmental needs.",
  },
  {
    num: "2",
    icon: <Map className="w-8 h-8 text-white" strokeWidth={1.5} />,
    title: "Customized Training Plan",
    desc: "Create a tailored roadmap addressing organizational goals.",
  },
  {
    num: "3",
    icon: <Package className="w-8 h-8 text-white" strokeWidth={1.5} />,
    title: "Flexible Program Delivery",
    desc: "Deliver adaptable programs aligned with industry and organizational needs.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-16">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-10">
          <h2
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            How We <span className="text-blue-600">Deliver Results</span> That Matter?
          </h2>
          <p className="text-gray-500 text-sm" style={{ fontFamily: "'Circular Std', sans-serif" }}>
            A Structured Three-Step Approach to{" "}
            <span className="text-blue-500">Skill Development</span>
          </p>
        </div>

        {/* Step cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative max-w-[300px] md:max-w-none mx-auto w-full bg-[#f4f8ff] border border-blue-200 rounded-xl p-5 md:p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Step number badge */}
              <div className="absolute top-3 left-3 md:top-4 md:left-4 w-6 h-6 md:w-7 md:h-7 rounded-full bg-white shadow-sm flex items-center justify-center border border-gray-100">
                <span
                  className="text-gray-900 text-[10px] md:text-xs font-bold"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  {step.num}
                </span>
              </div>

              {/* Left blue accent bar */}
              <div className="absolute top-[20%] bottom-[20%] -left-[1px] w-1.5 bg-blue-600 rounded-r-sm" />
              
              {/* Right blue accent bar */}
              <div className="absolute top-[20%] bottom-[20%] -right-[1px] w-1.5 bg-blue-600 rounded-l-sm" />

              {/* Icon circle */}
              <div className="flex justify-center mb-4 md:mb-6 mt-2 md:mt-4">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#1a73e8] flex items-center justify-center shadow-[0_8px_16px_rgba(26,115,232,0.3)]">
                  {/* Clone icon to adjust size on mobile via wrapper classes if needed, or just let it scale */}
                  <div className="[&>svg]:w-5 [&>svg]:h-5 md:[&>svg]:w-6 md:[&>svg]:h-6 text-white">
                    {step.icon}
                  </div>
                </div>
              </div>

              <h3
                className="text-[15px] md:text-xl font-medium md:font-bold text-gray-900 text-center"
                style={{ fontFamily: "'Circular Std', sans-serif" }}
              >
                {step.title}
              </h3>
              
              <p
                className="hidden md:block text-gray-600 text-sm text-center leading-relaxed px-2 mt-3"
                style={{ fontFamily: "'Circular Std', sans-serif" }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
