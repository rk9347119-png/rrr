import React from 'react';
import { Reveal } from './Reveal';

const GIFTS = [
  { title: "For Her", image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?q=80&w=800&auto=format&fit=crop" },
  { title: "For Him", image: "https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?q=80&w=800&auto=format&fit=crop" },
  { title: "Anniversary", image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop" },
  { title: "Birthdays", image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=800&auto=format&fit=crop" }
];

export const Gifting: React.FC = () => {
  return (
    <section id="gifting" className="py-32 bg-[#FCE7F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-[#881337] font-bold text-[10px] uppercase tracking-[0.3em]">Curated</span>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-[#881337] mt-3">The Art of Gifting</h2>
          </div>
        </Reveal>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GIFTS.map((gift, idx) => (
            <Reveal key={idx} delay={idx * 150} className="h-full">
              <div className="relative group cursor-pointer overflow-hidden h-full aspect-[4/5] bg-white">
                <img 
                  src={gift.image} 
                  alt={gift.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-elegant group-hover:scale-105 opacity-90 group-hover:opacity-100 grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#881337]/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                
                <div className="absolute inset-0 flex flex-col items-center justify-end p-6 pb-10">
                  <h3 className="text-[#FFF0F5] text-2xl font-serif italic mb-3 transform group-hover:-translate-y-1 transition-transform duration-500">{gift.title}</h3>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#FFF0F5] border-b border-transparent group-hover:border-[#FFF0F5] transition-all duration-300 pb-1">Discover</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};