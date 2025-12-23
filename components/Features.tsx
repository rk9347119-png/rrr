import React from 'react';
import { Truck, ShieldCheck, Clock } from 'lucide-react';
import { Reveal } from './Reveal';

export const Features: React.FC = () => {
  return (
    <div className="bg-[#FFF0F5] text-[#881337] py-24 border-t border-[#FECDD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-[#FECDD3]">
          <Reveal delay={0}>
            <div className="flex flex-col items-center px-4 pt-8 md:pt-0">
              <Truck className="h-8 w-8 text-[#881337] mb-6 opacity-80" strokeWidth={1} />
              <h3 className="text-lg font-serif font-medium mb-3 tracking-wide text-[#881337]">Global Shipping</h3>
              <p className="text-[#9F1239] text-xs leading-relaxed max-w-xs uppercase tracking-wide">Complimentary insured delivery <br/>on all orders.</p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="flex flex-col items-center px-4 pt-8 md:pt-0">
              <ShieldCheck className="h-8 w-8 text-[#881337] mb-6 opacity-80" strokeWidth={1} />
              <h3 className="text-lg font-serif font-medium mb-3 tracking-wide text-[#881337]">Lifetime Warranty</h3>
              <p className="text-[#9F1239] text-xs leading-relaxed max-w-xs uppercase tracking-wide">We stand by the craftsmanship <br/>of every piece.</p>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="flex flex-col items-center px-4 pt-8 md:pt-0">
              <Clock className="h-8 w-8 text-[#881337] mb-6 opacity-80" strokeWidth={1} />
              <h3 className="text-lg font-serif font-medium mb-3 tracking-wide text-[#881337]">30-Day Returns</h3>
              <p className="text-[#9F1239] text-xs leading-relaxed max-w-xs uppercase tracking-wide">Shop with confidence with our <br/>complimentary policy.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};