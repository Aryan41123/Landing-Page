// Who Should Join — Blue card with 4 professional types
// Matches enterprise.accredian.com "Strategic Skill Enhancement" section

import Image from "next/image";
import { Monitor, X, GraduationCap, Briefcase } from "lucide-react";

const profiles = [
  {
    icon: <Monitor className="w-7 h-7 text-white" />,
    title: "Tech Professionals",
    desc: "Enhance expertise, embrace tech, drive innovation.",
  },
  {
    icon: <X className="w-7 h-7 text-white" />,
    title: "Non-Tech Professionals",
    desc: "Adapt digitally, collaborate in tech environments.",
  },
  {
    icon: <GraduationCap className="w-7 h-7 text-white" />,
    title: "Emerging Professionals",
    desc: "Develop powerful skills for rapid career growth.",
  },
  {
    icon: <Briefcase className="w-7 h-7 text-white" />,
    title: "Senior Professionals",
    desc: "Strengthen leadership, enhance strategic decisions.",
  },
];

export function BenefitsSection() {
  return (
    <section className="bg-white py-16 px-4 md:px-8">
      <div className="max-w-[1320px] mx-auto">
        {/* Seamless blue card container */}
        <div className="bg-[#1a73e8] rounded-xl md:rounded-2xl overflow-hidden shadow-xl text-white">
          <div className="flex flex-col md:flex-row items-stretch">
            {/* Left — label + heading + image */}
            <div className="md:w-5/12 relative flex flex-col justify-between pt-12 px-8 md:px-14 pb-0 md:min-h-[400px]">
              <div>
                <p
                  className="text-white/90 text-sm md:text-base font-semibold mb-2"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  Who Should Join?
                </p>
                <h2
                  className="text-white text-[22px] md:text-3xl lg:text-[2.25rem] font-bold leading-[1.2] mb-4 md:mb-8"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  Strategic Skill Enhancement
                </h2>
              </div>

              {/* Positioned Image - Hidden on mobile */}
              <div className="hidden md:block mt-auto w-full max-w-[340px] md:max-w-[380px] mx-auto -mb-1">
                <Image
                  src="/imagehuman.png"
                  alt="Professionals"
                  width={380}
                  height={300}
                  className="object-contain object-bottom w-full h-auto block"
                />
              </div>
            </div>

            {/* Right — 2×2 profile grid without borders */}
            <div className="md:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 px-8 pb-10 pt-4 md:p-10 md:py-16 md:pr-16 content-center">
              {profiles.map((profile, i) => (
                <div key={i} className="flex flex-row md:flex-col items-start gap-5 md:gap-0">
                  {/* Icon wrapper */}
                  <div className="md:mb-5 [&>svg]:w-9 [&>svg]:h-9 md:[&>svg]:w-10 md:[&>svg]:h-10 text-white shrink-0 mt-1 md:mt-0">
                    {profile.icon}
                  </div>
                  <div className="flex flex-col">
                    <h3
                      className="text-white font-bold text-base md:text-xl mb-1 md:mb-2"
                      style={{ fontFamily: "'Circular Std', sans-serif" }}
                    >
                      {profile.title}
                    </h3>
                    <p
                      className="text-white/90 text-[13px] md:text-sm leading-relaxed"
                      style={{ fontFamily: "'Circular Std', sans-serif" }}
                    >
                      {profile.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
