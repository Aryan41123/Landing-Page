import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#212121] md:bg-white pt-16 pb-8 px-6 border-t border-gray-200 mt-12" style={{ fontFamily: "'Circular Std', sans-serif" }}>
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Left: Logo and Socials */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex flex-col leading-[1.1] shrink-0">
              <span className="text-[1.85rem] font-extrabold text-[#1a56db] tracking-[-0.5px]">accredian</span>
              <span className="text-[0.7rem] text-gray-500 tracking-[0.04em] font-medium lowercase">credentials that matter</span>
            </Link>
            <div className="flex items-center gap-4 text-gray-200 md:text-gray-700 text-xl">
              <a href="#" className="hover:text-[#1a73e8] transition-colors"><i className="fa fa-facebook-square" aria-hidden="true"></i></a>
              <a href="#" className="hover:text-[#1a73e8] transition-colors"><i className="fa fa-linkedin-square" aria-hidden="true"></i></a>
              <a href="#" className="hover:text-[#1a73e8] transition-colors"><i className="fa fa-twitter" aria-hidden="true"></i></a>
              <a href="#" className="hover:text-[#1a73e8] transition-colors"><i className="fa fa-instagram" aria-hidden="true"></i></a>
              <a href="#" className="hover:text-[#1a73e8] transition-colors"><i className="fa fa-youtube-play" aria-hidden="true"></i></a>
            </div>
          </div>
          
          {/* Right: Enquire Button */}
          <div className="flex flex-col items-center gap-2">
            <a href="#enquire" className="bg-[#1a73e8] hover:bg-blue-700 text-white font-bold py-2.5 px-8 rounded-md shadow-sm transition-colors text-[15px]">
              Enquire Now
            </a>
            <span className="text-gray-300 md:text-gray-600 text-[13px] font-medium">Speak with our Advisor</span>
          </div>
        </div>

        <hr className="border-gray-400 mt-2 mb-2" />

        {/* Middle Section */}
        <div className="flex flex-col md:flex-row justify-between gap-12">
          {/* Left Column */}
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-white md:text-gray-900 text-[17px] mb-1">Accredian</h4>
            <Link href="#" className="text-gray-300 md:text-gray-600 text-[15px] font-medium hover:text-[#1a73e8]">About</Link>
            <Link href="#" className="text-gray-300 md:text-gray-600 text-[15px] font-medium hover:text-[#1a73e8]">Blog</Link>
            <Link href="#" className="text-gray-300 md:text-gray-600 text-[15px] font-medium hover:text-[#1a73e8]">Why Accredian</Link>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-3 max-w-[500px]">
            <h4 className="font-bold text-white md:text-gray-900 text-[17px] mb-1">Contact Us</h4>
            <p className="text-gray-300 md:text-gray-600 text-[15px] font-medium">
              Email us: <a href="mailto:enterprise@accredian.com" className="text-[#1a73e8] hover:underline">enterprise@accredian.com</a>
            </p>
            <p className="text-gray-300 md:text-gray-600 text-[15px] font-medium leading-relaxed">
              Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
            </p>
          </div>
        </div>

        <hr className="border-gray-400 mt-2 mb-1" />

        {/* Bottom Section */}
        <div className="text-center text-gray-300 md:text-gray-600 text-[13px] font-medium">
          © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
        </div>

      </div>
    </footer>
  );
}
