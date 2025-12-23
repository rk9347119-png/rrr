import React from 'react';
import { Play } from 'lucide-react';
import { Button } from './Button';
import { Reveal } from './Reveal';

export const VideoSection: React.FC = () => {
  return (
    <section className="relative h-[600px] md:h-[800px] w-full overflow-hidden bg-[#500724] group">
      {/* Video Background */}
      <div className="absolute inset-0 opacity-80">
        <video
          className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[30s] ease-linear grayscale-[30%]"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1596914682057-2f78326a575a?q=80&w=2000&auto=format&fit=crop"
        >
          <source src="https://videos.pexels.com/video-files/7653457/7653457-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
      </div>
      
      {/* Overlay - Deep Pink Luxury */}
      <div className="absolute inset-0 bg-[#500724]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#500724]/80 via-transparent to-[#500724]/20" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <Reveal>
          <span className="text-[#FFF0F5] uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block border-b border-[#FFF0F5]/30 pb-2">
            The Campaign
          </span>
        </Reveal>
        
        <Reveal delay={200}>
          <h2 className="text-5xl md:text-8xl font-serif text-[#FFF0F5] mb-10 leading-none tracking-tight">
            Elegance <br/>
            <span className="italic font-light opacity-90">Personified</span>
          </h2>
        </Reveal>
        
        <Reveal delay={400}>
          <div className="flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-8 justify-center mt-6">
              <Button variant="outline" size="lg" className="border-[#FFF0F5] text-[#FFF0F5] hover:bg-[#FFF0F5] hover:text-[#881337] tracking-[0.2em]">
                  View Lookbook
              </Button>
              
              <button className="flex items-center space-x-3 text-[#FFF0F5] group/play hover:text-[#FECDD3] transition-colors">
                  <div className="w-14 h-14 rounded-full border border-[#FFF0F5]/30 flex items-center justify-center group-hover/play:border-[#FFF0F5] group-hover/play:bg-[#FFF0F5]/10 transition-all backdrop-blur-sm">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Play Film</span>
              </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};