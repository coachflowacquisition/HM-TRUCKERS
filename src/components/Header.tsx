import React, { useState } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';

export default function Header({ settings }: { settings?: any }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="glass-nav sticky top-0 w-full z-[1000] border-b border-white/5 shadow-md">
      <nav className="flex justify-between items-center h-20 px-4 md:px-8 max-w-[1300px] mx-auto" aria-label="Main Navigation">
        {/* Logo and branding */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-10 h-10 bg-[#D50000] rounded-full flex items-center justify-center text-white text-lg font-black tracking-tighter">
            HM
          </div>
          <div>
            <div className="text-lg md:text-xl font-black text-white tracking-tight leading-none font-poppins">
              HM TRUCKERS
            </div>
            <div className="text-[9px] md:text-[10px] text-[#AAAAAA] tracking-widest uppercase mt-1 leading-none font-poppins">
              Dispatch • Consult • Train
            </div>
          </div>
        </div>

        {/* Desktop Navigation links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            onClick={(e) => handleScroll('home', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] transition-all duration-300 font-medium text-sm font-poppins"
          >
            Home
          </a>
          <a
            href="#services"
            onClick={(e) => handleScroll('services', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] transition-all duration-300 font-medium text-sm font-poppins"
          >
            Services
          </a>
          <a
            href="#training"
            onClick={(e) => handleScroll('training', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] transition-all duration-300 font-medium text-sm font-poppins"
          >
            Training
          </a>
          <a
            href="#testimonials"
            onClick={(e) => handleScroll('testimonials', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] transition-all duration-300 font-medium text-sm font-poppins"
          >
            Resources
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScroll('contact', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] transition-all duration-300 font-medium text-sm font-poppins"
          >
            Contact
          </a>
        </div>

        {/* Action button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={(e) => handleScroll('contact', e)}
            className="btn-primary px-6 py-3 rounded-lg text-sm font-bold font-poppins inline-flex items-center gap-2"
          >
            Book Call
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white/80 hover:text-white p-2"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu side drawer / dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#090909] border-b border-white/5 py-4 px-6 flex flex-col gap-4 animate-fade-in">
          <a
            href="#home"
            onClick={(e) => handleScroll('home', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] text-base py-1 font-poppins transition-colors"
          >
            Home
          </a>
          <a
            href="#services"
            onClick={(e) => handleScroll('services', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] text-base py-1 font-poppins transition-colors"
          >
            Services
          </a>
          <a
            href="#training"
            onClick={(e) => handleScroll('training', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] text-base py-1 font-poppins transition-colors"
          >
            Training
          </a>
          <a
            href="#testimonials"
            onClick={(e) => handleScroll('testimonials', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] text-base py-1 font-poppins transition-colors"
          >
            Resources
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScroll('contact', e)}
            className="text-[#DDDDDD] hover:text-[#FF2A2A] text-base py-1 font-poppins transition-colors"
          >
            Contact
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScroll('contact', e)}
            className="btn-primary py-3 rounded-lg text-center text-sm font-bold font-poppins block"
          >
            Book Call
          </a>
        </div>
      )}
    </header>
  );
}
