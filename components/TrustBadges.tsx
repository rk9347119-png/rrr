import React from 'react';
import { Truck, ShieldCheck, Award, RefreshCw } from 'lucide-react';
import { Reveal } from './Reveal';

export const TrustBadges: React.FC = () => {
  return (
    <div className="bg-[#FFF0F5] border-y border-[#FECDD3]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-[#FECDD3]">
            <div className="flex flex-col items-center text-center group px-4">
              <ShieldCheck className="h-5 w-5 text-[#881337] mb-3 opacity-80" strokeWidth={1} />
              <h3 className="font-serif italic text-base text-[#881337]">Certified Authentic</h3>
            </div>
            <div className="flex flex-col items-center text-center group px-4">
              <Truck className="h-5 w-5 text-[#881337] mb-3 opacity-80" strokeWidth={1} />
              <h3 className="font-serif italic text-base text-[#881337]">Complimentary Shipping</h3>
            </div>
            <div className="flex flex-col items-center text-center group px-4">
              <RefreshCw className="h-5 w-5 text-[#881337] mb-3 opacity-80" strokeWidth={1} />
              <h3 className="font-serif italic text-base text-[#881337]">30 Day Returns</h3>
            </div>
            <div className="flex flex-col items-center text-center group px-4">
              <Award className="h-5 w-5 text-[#881337] mb-3 opacity-80" strokeWidth={1} />
              <h3 className="font-serif italic text-base text-[#881337]">Lifetime Warranty</h3>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};