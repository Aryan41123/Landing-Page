"use client";

import { useEffect, useState } from "react";
import { X, ChevronDown } from "lucide-react";

export function EnquireModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setIsOpen(window.location.hash === "#enquire");
    };
    
    // Check on mount
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (!isOpen) return null;

  const close = () => {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-[850px] bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200">
        
        {/* Left Side: Image */}
        <div 
          className="hidden md:block md:w-[45%] bg-cover bg-center"
          style={{ backgroundImage: "url('/business-v2.webp')" }}
        />
        
        {/* Right Side: Form */}
        <div className="w-full md:w-[55%] p-6 md:p-8 relative bg-white">
          <button 
            onClick={close}
            className="absolute top-5 right-5 text-gray-400 hover:text-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <h2 className="text-[22px] font-bold text-gray-900 mb-6" style={{ fontFamily: "'Circular Std', sans-serif" }}>
            Enquire Now
          </h2>
          
          <form className="space-y-3.5" onSubmit={(e) => { e.preventDefault(); close(); }}>
            <input 
              type="text" 
              placeholder="Enter Name" 
              className="w-full border-b border-gray-300 py-2 text-[13px] focus:outline-none focus:border-[#1a73e8] transition-colors bg-transparent placeholder-gray-400"
              required
            />
            <input 
              type="email" 
              placeholder="Enter Email" 
              className="w-full border-b border-gray-300 py-2 text-[13px] focus:outline-none focus:border-[#1a73e8] transition-colors bg-transparent placeholder-gray-400"
              required
            />
            
            <div className="flex border-b border-gray-300 focus-within:border-[#1a73e8] transition-colors">
              <div className="flex items-center gap-2 py-2 pr-3 border-r border-gray-300">
                <img src="https://flagcdn.com/w20/in.png" alt="India" className="w-4 object-contain" />
                <span className="text-[13px] text-gray-700">+91</span>
              </div>
              <input 
                type="tel" 
                className="w-full py-2 pl-3 text-[13px] focus:outline-none bg-transparent placeholder-gray-400"
                required
              />
            </div>

            <input 
              type="text" 
              placeholder="Enter company name" 
              className="w-full border-b border-gray-300 py-2 text-[13px] focus:outline-none focus:border-[#1a73e8] transition-colors bg-transparent placeholder-gray-400"
            />
            
            <div className="relative">
              <select defaultValue="" className="w-full border-b border-gray-300 py-2 text-[13px] focus:outline-none focus:border-[#1a73e8] transition-colors bg-transparent text-gray-400 appearance-none cursor-pointer">
                <option value="" disabled hidden>Select Domain</option>
                <option value="Product Management" className="text-gray-900">Product Management</option>
                <option value="Data Science" className="text-gray-900">Data Science</option>
                <option value="Tech Leadership" className="text-gray-900">Tech Leadership</option>
              </select>
              <ChevronDown className="absolute right-1 top-2.5 w-3.5 h-3.5 text-gray-300 pointer-events-none" />
            </div>
            
            <input 
              type="number" 
              placeholder="Enter No. of candidates" 
              className="w-full border-b border-gray-300 py-2 text-[13px] focus:outline-none focus:border-[#1a73e8] transition-colors bg-transparent placeholder-gray-400"
            />
            
            <div className="relative">
              <select defaultValue="" className="w-full border-b border-gray-300 py-2 text-[13px] focus:outline-none focus:border-[#1a73e8] transition-colors bg-transparent text-gray-400 appearance-none cursor-pointer" required>
                <option value="" disabled hidden>Select Mode of Delivery *</option>
                <option value="Online" className="text-gray-900">Online</option>
                <option value="Offline" className="text-gray-900">Offline</option>
                <option value="Hybrid" className="text-gray-900">Hybrid</option>
              </select>
              <ChevronDown className="absolute right-1 top-2.5 w-3.5 h-3.5 text-gray-300 pointer-events-none" />
            </div>
            
            <input 
              type="text" 
              placeholder="Eg: Gurgoan, Delhi, India" 
              className="w-full border-b border-gray-300 py-2 text-[13px] focus:outline-none focus:border-[#1a73e8] transition-colors bg-transparent placeholder-gray-400"
            />
            
            <button 
              type="submit" 
              className="w-full bg-[#1a73e8] hover:bg-blue-700 text-white font-medium py-2.5 rounded-md transition-colors mt-6 text-[15px]"
              style={{ fontFamily: "'Circular Std', sans-serif" }}
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
