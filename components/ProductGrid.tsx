import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Heart } from 'lucide-react';
import { Reveal } from './Reveal';

export const ProductGrid: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Rings', 'Necklaces', 'Earrings'];

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category.includes(filter));

  return (
    <section id="collections" className="py-32 bg-[#FFF0F5] relative z-10">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-12">
        
        {/* Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-[#FECDD3] pb-6">
            <div>
              <span className="text-[#881337] font-bold text-[10px] uppercase tracking-[0.3em] mb-2 block">Catalogue</span>
              <h2 className="text-5xl font-serif font-light text-[#881337]">Curated Selection</h2>
            </div>
            
            <div className="flex gap-10 mt-8 md:mt-0">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                    filter === f ? 'text-[#881337] font-bold border-b border-[#881337]' : 'text-[#9F1239] opacity-60 hover:opacity-100 hover:text-[#881337]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Grid - Clean & Structural */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
          {filteredProducts.map((product, index) => (
            <Reveal key={product.id} delay={index % 4 * 100} className="h-full">
              <div className="group relative cursor-pointer flex flex-col">
                
                {/* Image Container */}
                <div className="img-zoom-container relative aspect-[3/4] overflow-hidden bg-white border border-[#FECDD3]/30">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="absolute inset-0 h-full w-full object-cover will-change-transform"
                  />
                  
                  {product.imageHover && (
                    <img 
                      src={product.imageHover} 
                      alt={product.name} 
                      className="absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-elegant"
                    />
                  )}

                  {/* Minimal Heart */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-[#FFF0F5]/90 p-2 rounded-full hover:bg-[#FFE4E6] transition-colors">
                      <Heart className="h-3 w-3 text-[#881337]" strokeWidth={1.5} />
                    </button>
                  </div>
                  
                  {/* New Tag */}
                  {product.isNew && (
                     <div className="absolute top-3 left-3 bg-[#881337] text-[#FFF0F5] text-[9px] uppercase font-bold tracking-widest px-2 py-1">
                       New
                     </div>
                  )}
                </div>

                {/* Details - Professional */}
                <div className="mt-5 flex flex-col items-start space-y-1">
                  <div className="flex justify-between w-full items-baseline">
                    <h3 className="text-lg font-serif text-[#881337] group-hover:underline decoration-[0.5px] underline-offset-4 decoration-[#BE123C] transition-all">
                      {product.name}
                    </h3>
                    <span className="text-[11px] font-medium text-[#881337] tracking-wide">
                      ${product.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#9F1239] uppercase tracking-wider">{product.category}</p>
                  
                  <button className="mt-2 text-[10px] uppercase font-bold tracking-[0.2em] text-[#881337] opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                    Add to Bag
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        
        <Reveal delay={200}>
          <div className="mt-24 text-center">
             <button className="border border-[#881337] text-[#881337] px-10 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-[#881337] hover:text-[#FFF0F5] transition-colors duration-300">
               View All Products
             </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};