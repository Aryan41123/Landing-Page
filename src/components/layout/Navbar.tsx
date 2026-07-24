"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#accredian-edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faq" },
  { label: "Testimonials", href: "#testimonials" },
];

export function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (label: string) => {
    setActiveLink(label);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 border-b border-gray-200 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[60px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-[1.1] shrink-0" onClick={() => handleLinkClick("Home")}>
          <span className="text-[1.35rem] font-extrabold text-[#1a56db] tracking-[-0.5px]">accredian</span>
          <span className="text-[0.6rem] text-gray-500 tracking-[0.04em] font-medium lowercase">credentials that matter</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative px-3 py-2 text-[15px] whitespace-nowrap transition-colors duration-200 rounded-md group
                ${activeLink === link.label ? "text-[#1a56db] font-bold" : "text-gray-700 font-medium hover:text-[#1a56db]"}`}
              onClick={() => handleLinkClick(link.label)}
            >
              {link.label}
              <span className={`absolute bottom-0 left-3 right-3 h-[2px] bg-[#1a56db] rounded-sm transition-transform duration-200 origin-center
                ${activeLink === link.label ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1.5"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`block w-[22px] h-[2px] bg-gray-700 rounded-sm transition-all duration-300 origin-center ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block w-[22px] h-[2px] bg-gray-700 rounded-sm transition-all duration-300 origin-center ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-[22px] h-[2px] bg-gray-700 rounded-sm transition-all duration-300 origin-center ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-[68px] right-6 w-[220px] bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-6 flex flex-col gap-4 transition-all duration-200 origin-top-right
        ${menuOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={`text-[15px] transition-colors duration-150 block w-fit
              ${activeLink === link.label 
                ? "text-[#1a73e8] font-bold border-b-2 border-[#1a73e8] pb-[1px]" 
                : "text-gray-900 font-medium hover:text-[#1a73e8]"}`}
            onClick={() => handleLinkClick(link.label)}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
