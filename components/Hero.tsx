import React from 'react';
import { Button } from './Button';
import { Reveal } from './Reveal';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#FFF0F5]">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          className="w-full h-full object-cover opacity-60"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://videos.pexels.com/video-files/5650893/5650893-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        {/* Light Pink Overlay to make dark text readable */}
        <div className="absolute inset-0 bg-[#FFF0F5]/60 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[#FFF0F5]/40" />
      </div>

      {/* Hero Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10 pt-12">
        <Reveal variant="blur">
          <div className="mb-6 border border-[#881337]/20 px-4 py-2 bg-[#FFF0F5]/30 backdrop-blur-sm">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#881337] font-semibold">
              Maison Lumière • Est 1985
            </span>
          </div>
        </Reveal>
        
        <div className="relative mb-8">
           <Reveal delay={200} variant="fade-up">
            <h1 className="text-[12vw] md:text-[9rem] font-serif leading-[0.85] tracking-tighter text-[#881337] mix-blend-multiply opacity-90">
              TIMELESS
            </h1>
           </Reveal>
           <Reveal delay={400} variant="fade-up">
            <h1 className="text-[12vw] md:text-[9rem] font-serif leading-[0.85] tracking-tighter text-[#881337] italic ml-12 mix-blend-multiply opacity-90">
              ELEGANCE
            </h1>
           </Reveal>
        </div>

        <Reveal delay={600} variant="blur">
          <div className="mt-12 flex flex-col items-center">
            <button className="group relative overflow-hidden px-10 py-4 bg-[#881337] text-[#FFF0F5] transition-all duration-300 hover:px-14">
              <span className="relative z-10 text-[10px] uppercase tracking-[0.25em] font-bold">Discover Collection</span>
              <div className="absolute inset-0 bg-[#9F1239] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </button>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-10 left-10 hidden md:block">
         <Reveal delay={1000} variant="fade-up">
            <div className="text-[9px] uppercase tracking-[0.2em] text-[#881337] font-medium vertical-rl writing-mode-vertical">Scroll to Explore</div>
         </Reveal>
      </div>
    </div>
  );
};