import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FFF0F5] text-[#881337] pt-32 pb-16 border-t border-[#FECDD3]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-24">
          <div className="col-span-1 md:col-span-1">
             <span className="text-3xl font-serif font-medium text-[#881337] mb-6 block tracking-wide">LUMIÈRE</span>
             <p className="text-[11px] font-medium tracking-wide leading-loose text-[#9F1239] uppercase">
               Paris • New York • Tokyo <br/>
               Est. 1985
             </p>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold mb-6 text-[10px] uppercase tracking-[0.2em] text-[#881337]">Collection</h4>
            <ul className="space-y-3 text-[11px] text-[#9F1239] tracking-[0.1em] uppercase font-medium">
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">High Jewelry</a></li>
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Bridal</a></li>
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Watches</a></li>
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Gifts</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold mb-6 text-[10px] uppercase tracking-[0.2em] text-[#881337]">Maison</h4>
            <ul className="space-y-3 text-[11px] text-[#9F1239] tracking-[0.1em] uppercase font-medium">
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Our Heritage</a></li>
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div className="col-span-1">
             <h4 className="font-bold mb-6 text-[10px] uppercase tracking-[0.2em] text-[#881337]">Legal</h4>
            <ul className="space-y-3 text-[11px] text-[#9F1239] tracking-[0.1em] uppercase font-medium">
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#BE123C] transition-colors">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-24 flex flex-col md:flex-row justify-between items-end mt-12">
          <div className="flex space-x-6 mb-8 md:mb-0">
              <a href="#" className="text-[#881337] hover:text-[#BE123C] transition-colors"><Instagram className="h-4 w-4" strokeWidth={1} /></a>
              <a href="#" className="text-[#881337] hover:text-[#BE123C] transition-colors"><Facebook className="h-4 w-4" strokeWidth={1} /></a>
              <a href="#" className="text-[#881337] hover:text-[#BE123C] transition-colors"><Twitter className="h-4 w-4" strokeWidth={1} /></a>
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#9F1239] font-medium">&copy; 2024 Lumière High Jewelry</p>
        </div>
      </div>
    </footer>
  );
};