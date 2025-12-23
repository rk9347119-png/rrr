import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ease-elegant ${isScrolled ? 'bg-[#FFF0F5]/90 backdrop-blur-md py-4 border-b border-[#FECDD3]/50' : 'bg-transparent py-8'} `}>
        <div className="max-w-[1800px] mx-auto px-6 sm:px-12">
          <div className="flex justify-between items-center relative">
            
            {/* Mobile Trigger */}
            <div className="md:hidden flex items-center z-50">
              <div onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 -ml-2 text-[#881337] hover:text-[#BE123C] transition-colors cursor-pointer">
                {isMobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1} /> : <Menu className="h-5 w-5" strokeWidth={1} />}
              </div>
            </div>

            {/* Desktop Navigation (Left Split) - Minimal */}
            <div className="hidden md:flex space-x-12 items-center w-1/3">
              <a href="#new-arrivals" className="text-[11px] uppercase tracking-[0.2em] text-[#881337] hover:text-[#BE123C] transition-colors duration-300 font-medium">
                New Arrivals
              </a>
              <a href="#collections" className="text-[11px] uppercase tracking-[0.2em] text-[#881337] hover:text-[#BE123C] transition-colors duration-300 font-medium">
                Collections
              </a>
              <a href="#gifting" className="text-[11px] uppercase tracking-[0.2em] text-[#881337] hover:text-[#BE123C] transition-colors duration-300 font-medium">
                Maison
              </a>
            </div>

            {/* Logo (Centered) - Professional */}
            <div className="flex-shrink-0 flex items-center justify-center w-full md:w-1/3 absolute md:static left-0 right-0 pointer-events-none md:pointer-events-auto">
              <div className="flex flex-col items-center cursor-pointer pointer-events-auto group">
                <span className={`font-serif tracking-[0.15em] text-[#881337] transition-all duration-700 ${isScrolled ? 'text-2xl font-medium' : 'text-4xl font-normal'}`}>LUMIÈRE</span>
              </div>
            </div>

            {/* Icons (Right Split) */}
            <div className="flex items-center justify-end space-x-8 w-auto md:w-1/3 z-10">
              <div className="hidden md:block relative group">
                <Search className="h-4 w-4 cursor-pointer text-[#881337] hover:text-[#BE123C] transition-colors duration-300" strokeWidth={1} />
              </div>
              <User className="hidden md:block h-4 w-4 cursor-pointer text-[#881337] hover:text-[#BE123C] transition-colors duration-300" strokeWidth={1} />
              <div className="relative cursor-pointer text-[#881337] hover:text-[#BE123C] transition-colors duration-300 group">
                <ShoppingBag className="h-4 w-4" strokeWidth={1} />
                <span className="absolute -top-1.5 -right-1.5 bg-[#881337] text-[#FFF0F5] text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-[#FFF0F5] z-40 flex flex-col justify-center items-center space-y-8 animate-fade-in-up">
            <a href="#new-arrivals" className="text-3xl font-serif text-[#881337]" onClick={() => setIsMobileMenuOpen(false)}>New Arrivals</a>
            <a href="#collections" className="text-3xl font-serif text-[#881337]" onClick={() => setIsMobileMenuOpen(false)}>Collections</a>
            <a href="#gifting" className="text-3xl font-serif text-[#881337]" onClick={() => setIsMobileMenuOpen(false)}>Gifts</a>
            <a href="#account" className="text-3xl font-serif text-[#881337]" onClick={() => setIsMobileMenuOpen(false)}>My Account</a>
          </div>
        )}
      </nav>
    </>
  );
};