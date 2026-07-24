"use client";

import Image from "next/image";

const stats = [
  {
    value: "10K+",
    label: "Professionals Trained For Exceptional Career Success",
  },
  {
    value: "200+",
    label: "Sessions Delivered With Unmatched Learning Excellence",
  },
  {
    value: "5K+",
    label: "Active Learners Engaged In Dynamic Courses",
  },
];

const clientLogos = [
  { id: "reliance", src: "/rel.png",   alt: "Reliance Industries", h: 72 },
  { id: "hcl",      src: "/hcl.png",   alt: "HCL",                 h: 60 },
  { id: "ibm",      src: "/ibm.png",   alt: "IBM",                 h: 60 },
  { id: "crif",     src: "/crif.png",  alt: "CRIF",                h: 60 },
  { id: "adp",      src: "/adp.svg",   alt: "ADP",                 h: 64 },
  { id: "bayer",    src: "/bayer.svg", alt: "Bayer",               h: 78 },
];

export function LogosSection() {
  return (
    <>
      {/* ── Stats: Our Track Record ─────────────────────────────────── */}
      <section id="stats" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            Our <span className="text-[#1a73e8]">Track Record</span>
          </h2>
          <p
            className="text-gray-600 mb-16 text-base md:text-[17px]"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            The Numbers Behind{" "}
            <span className="text-[#1a73e8]">Our Success</span>
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center w-full divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {stats.map((stat, i) => (
              <div key={i} className="flex-1 w-full py-6 md:py-2 flex flex-row md:flex-col items-center gap-6 md:gap-0">
                <div
                  className="inline-flex items-center justify-center bg-[#eef2ff] text-[#1a73e8] text-[15px] md:text-3xl font-bold px-6 py-2.5 md:px-10 md:py-3.5 rounded-full mb-0 md:mb-6 shrink-0 min-w-[85px] md:min-w-0"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  {stat.value}
                </div>
                <p
                  className="text-gray-900 text-[15px] font-medium leading-snug max-w-[280px] text-left md:text-center flex-1 md:flex-none"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Clients: Our Proven Partnerships ────────────────────────── */}
      <section id="clients" className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            Our Proven <span className="text-blue-600">Partnerships</span>
          </h2>
          <p
            className="text-gray-600 mb-10 text-base"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            Successful Collaborations With the{" "}
            <span className="text-blue-500">Industry&apos;s Best</span>
          </p>

          {/* Desktop Static Logos */}
          <div className="hidden lg:flex items-center justify-center gap-28 w-full">
            {clientLogos.map((logo) => (
              <div
                key={logo.id}
                className="flex items-center justify-center hover:opacity-100 transition-opacity duration-200"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  height={logo.h}
                  width={logo.h * 4}
                  className="object-contain w-auto"
                  style={{ height: logo.h, maxWidth: logo.h * 4 }}
                />
              </div>
            ))}
          </div>

          {/* Mobile Animated Logos */}
          <div className="flex lg:hidden overflow-hidden relative w-full [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex items-center gap-16 animate-[scroll_15s_linear_infinite] w-max">
              {[...clientLogos, ...clientLogos, ...clientLogos].map((logo, i) => (
                <div
                  key={`${logo.id}-${i}`}
                  className="flex items-center justify-center shrink-0"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    height={logo.h}
                    width={logo.h * 4}
                    className="object-contain w-auto"
                    style={{ height: logo.h, maxWidth: logo.h * 4 }}
                  />
                </div>
              ))}
            </div>
            <style>{`
              @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(calc(-33.33333% - 1.3333rem)); }
              }
            `}</style>
          </div>
        </div>
      </section>
    </>
  );
}
