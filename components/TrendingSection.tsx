import React from 'react';
import { PRODUCTS } from '../constants';
import { Reveal } from './Reveal';
import { ArrowRight } from 'lucide-react';

export const TrendingSection: React.FC = () => {
  const editorial1 = PRODUCTS[9]; 
  const editorial2 = PRODUCTS[0]; 
  
  return (
    <section className="bg-[#FFF0F5] border-b border-[#FECDD3] relative">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col lg:flex-row">
          
          {/* Sticky Text Column */}
          <div className="lg:w-[40%] px-8 md:px-16 py-24 lg:h-screen lg:sticky lg:top-0 flex flex-col justify-center border-r border-[#FECDD3]/30 z-10 bg-[#FFF0F5]">
            <Reveal variant="blur">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#BE123C] mb-8 block font-semibold">
                Editorial
              </span>
            </Reveal>
            
            <Reveal variant="fade-up" delay={100}>
              <h2 className="text-5xl md:text-7xl font-serif font-light text-[#881337] leading-[0.9] mb-10 -ml-1">
                The New <br/>
                <span className="italic text-[#9F1239] opacity-80">Avant-Garde</span>
              </h2>
            </Reveal>

            <Reveal variant="fade-up" delay={200}>
              <div className="space-y-6 max-w-sm">
                <p className="text-sm font-light text-[#881337] leading-loose">
                  Blurring the lines between sculpture and adornment. 
                  Our latest campaign explores the tension between organic curves and architectural precision.
                </p>
                <div className="h-px w-20 bg-[#881337]" />
                <button className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.25em] font-bold text-[#881337] group hover:text-[#BE123C] transition-colors">
                  <span>Read The Journal</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-2 transition-transform duration-500" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Scrolling Image Column */}
          <div className="lg:w-[60%] flex flex-col">
            <div className="relative w-full aspect-[4/5] lg:h-screen lg:aspect-auto overflow-hidden group">
               <Reveal variant="mask" className="w-full h-full block">
                  <img 
                    src={editorial1.image} 
                    alt="Campaign 1" 
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-out-expo group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#881337]/10 group-hover:bg-transparent transition-colors duration-700" />
               </Reveal>
               <div className="absolute bottom-12 left-12 text-[#FFF0F5] mix-blend-difference pointer-events-none">
                  <span className="text-[10px] uppercase tracking-[0.3em]">Volume I</span>
               </div>
            </div>
            
            <div className="relative w-full aspect-[4/5] lg:h-screen lg:aspect-auto overflow-hidden group border-t border-[#FFF0F5]">
               <Reveal variant="mask" className="w-full h-full block">
                  <img 
                    src={editorial2.image} 
                    alt="Campaign 2" 
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-out-expo group-hover:scale-105"
                  />
               </Reveal>
               <div className="absolute bottom-12 left-12 text-[#FFF0F5] mix-blend-difference pointer-events-none">
                  <span className="text-[10px] uppercase tracking-[0.3em]">Volume II</span>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};