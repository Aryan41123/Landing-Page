// CTA Banner — Blue card with headset icon + Contact Us button + Lead Form
// Matches enterprise.accredian.com "Want to Learn More About Our Training Solutions?" banner

import { Headphones } from "lucide-react";

export function CTASection() {
  return (
    <section id="contact" className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* ── Blue Banner ────────────────────────────────────────────── */}
        <div 
          className="relative rounded-xl overflow-hidden shadow-lg"
          style={{
            backgroundColor: "#1a73e8",
            backgroundImage: "radial-gradient(circle at 60% 180%, rgba(255,255,255,0.12) 30%, rgba(255,255,255,0.08) 30% 45%, rgba(255,255,255,0.04) 45% 60%, transparent 60%)"
          }}
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-6 md:px-12 py-8 md:py-10">
            {/* Left: icon + text */}
            <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-4 md:gap-6">
              <div className="w-[60px] h-[60px] md:w-[72px] md:h-[72px] bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-white/20">
                <Headphones className="w-8 h-8 md:w-10 md:h-10 text-[#1a73e8]" strokeWidth={2} />
              </div>
              <div className="flex flex-col gap-1">
                <h3
                  className="text-white font-bold text-[22px] md:text-[26px] leading-tight"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  Want to Learn More About Our Training Solutions?
                </h3>
                <p
                  className="text-white/90 text-[15px]"
                  style={{ fontFamily: "'Circular Std', sans-serif" }}
                >
                  Get Expert Guidance for Your Team's Success!
                </p>
              </div>
            </div>

            {/* Right: CTA button */}
            <a
              href="#enquire"
              className="shrink-0 flex items-center gap-2 bg-white text-[#1a73e8] font-bold text-[15px] px-8 py-3.5 rounded-md hover:bg-blue-50 transition-colors shadow-sm"
              style={{ fontFamily: "'Circular Std', sans-serif" }}
            >
              Contact Us
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M5 3l5 5-5 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
