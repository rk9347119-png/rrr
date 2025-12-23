import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { Reveal } from './Reveal';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#FFF5F7] border-t border-[#FECDD3]">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#881337] font-bold">Clientele</span>
          </div>
        </Reveal>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 200}>
              <div className="text-center group">
                <div className="text-[#BE123C] mb-6 flex justify-center opacity-100">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className={`h-2.5 w-2.5 ${idx < t.rating ? 'fill-current' : 'text-[#FECDD3]'}`} strokeWidth={0} />
                  ))}
                </div>
                <p className="text-[#881337] text-lg font-serif italic mb-6 leading-relaxed font-light">"{t.text}"</p>
                <div className="flex flex-col items-center border-t border-[#FECDD3] pt-6 w-16 mx-auto">
                  <h4 className="font-bold text-[9px] uppercase tracking-[0.2em] text-[#881337] mb-1">{t.name}</h4>
                  <span className="text-[9px] text-[#9F1239] tracking-wider">{t.location}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};