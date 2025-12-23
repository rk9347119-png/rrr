import React from 'react';
import { CATEGORIES } from '../constants';
import { Reveal } from './Reveal';

export const CategoryShowcase: React.FC = () => {
  return (
    <div className="py-40 bg-[#FFF0F5]">
      <div className="max-w-[1800px] mx-auto px-6 sm:px-12">
        <Reveal variant="blur">
          <div className="flex justify-between items-end mb-24 px-4 border-b border-[#FECDD3] pb-6">
            <h3 className="text-4xl md:text-5xl font-serif font-light text-[#881337] tracking-tight">
              Collections
            </h3>
            <span className="hidden md:block text-[10px] uppercase tracking-[0.2em] text-[#9F1239] mb-2">Curated by Artisans</span>
          </div>
        </Reveal>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8">
          {CATEGORIES.map((cat, idx) => (
            <div key={idx} className="group cursor-pointer relative">
              <Reveal variant="mask" delay={idx * 100} className="w-full">
                <div className="w-full aspect-[3/4] overflow-hidden relative rounded-t-full">
                   <div className="absolute inset-0 bg-[#FFE4E6] z-0" />
                   <img 
                     src={cat.image} 
                     alt={cat.name} 
                     className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-[1.6s] ease-out-expo"
                   />
                   {/* Overlay Text on Hover */}
                   <div className="absolute inset-0 bg-[#881337]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <span className="text-[#FFF0F5] text-xs uppercase tracking-[0.2em] font-medium border border-[#FFF0F5]/50 px-4 py-2 bg-[#881337]/20 backdrop-blur-sm">View</span>
                   </div>
                </div>
              </Reveal>
              
              <div className="mt-6 text-center">
                <span className="text-2xl font-serif italic text-[#881337] group-hover:text-[#BE123C] transition-colors block">
                  {cat.name}
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#9F1239] opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0 block mt-1">
                  Explore
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};