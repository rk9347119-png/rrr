import React, { useRef } from 'react';
import { PRODUCTS } from '../constants';
import { Reveal } from './Reveal';
import { ArrowRight } from 'lucide-react';

export const ExclusiveCollection: React.FC = () => {
  const exclusiveProducts = PRODUCTS.filter(p => p.price > 2000).slice(0, 5);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-32 bg-[#881337] text-[#FFF0F5] relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-12 relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-[#FFF0F5]/20 pb-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#FECDD3] block mb-4">High Jewelry</span>
              <h2 className="text-5xl md:text-6xl font-serif font-light text-[#FFF0F5] leading-none">
                Exclusive <span className="italic text-[#FDA4AF]">Selections</span>
              </h2>
            </div>
            <div className="mt-8 md:mt-0 flex items-center space-x-3 text-[10px] uppercase tracking-[0.3em] text-[#FFF0F5]/80 group cursor-pointer hover:text-[#FFF0F5] transition-colors">
              <span>View All</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Reveal>

        {/* Horizontal Scroll Container */}
        <div 
          ref={scrollContainerRef}
          className="flex space-x-6 overflow-x-auto hide-scrollbar pb-12"
        >
          {exclusiveProducts.map((product, idx) => (
            <Reveal 
              key={product.id} 
              delay={idx * 150} 
              className="min-w-[65vw] md:min-w-[280px] flex-shrink-0"
            >
              <div className="group cursor-pointer h-full relative flex flex-col">
                {/* Image Area - Compact & Deep Zoom */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#500724] mb-6">
                  <div className="absolute inset-0 bg-[#FFF0F5]/5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-elegant group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  />
                </div>

                {/* Details Block */}
                <div className="flex flex-col items-start w-full px-1">
                  
                  {/* Top Info */}
                  <div className="mb-3">
                    <span className="text-[8px] uppercase tracking-[0.25em] text-[#FECDD3] mb-1.5 block">{product.category}</span>
                    <h3 className="text-xl font-serif text-[#FFF0F5] font-light tracking-wide leading-tight group-hover:text-[#FCE7F3] transition-colors">{product.name}</h3>
                  </div>

                  {/* Description - Smaller text for compact card */}
                  <p className="text-[10px] text-[#FDA4AF] font-light tracking-wide leading-relaxed line-clamp-2 mb-4 max-w-xs group-hover:text-[#FECDD3] transition-colors">
                    {product.description}
                  </p>

                  {/* Separator */}
                  <div className="w-full h-px bg-[#FFF0F5]/20 mb-4 group-hover:bg-[#FFF0F5]/40 transition-colors" />

                  {/* Price & Action Row */}
                  <div className="flex justify-between items-center w-full">
                    <span className="text-sm font-serif font-light text-[#FFF0F5] tracking-wider">${product.price.toLocaleString()}</span>
                    
                    <button className="flex items-center space-x-2 text-[#FFF0F5]/60 hover:text-[#FFF0F5] transition-colors group/btn">
                      <span className="text-[8px] font-bold uppercase tracking-[0.2em] pb-0.5 border-b border-transparent group-hover/btn:border-[#FFF0F5] transition-all">Inquire</span>
                      <ArrowRight className="h-2.5 w-2.5 opacity-0 group-hover/btn:opacity-100 -translate-x-2 group-hover/btn:translate-x-0 transition-all duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};