import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryShowcase } from './components/CategoryShowcase';
import { ProductGrid } from './components/ProductGrid';
import { Gifting } from './components/Gifting';
import { TrustBadges } from './components/TrustBadges';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { AIConcierge } from './components/AIConcierge';
import { VideoSection } from './components/VideoSection';
import { TrendingSection } from './components/TrendingSection';
import { ExclusiveCollection } from './components/ExclusiveCollection';
import { Features } from './components/Features';

function App() {
  return (
    <div className="min-h-screen font-sans relative bg-[#FFF0F5]">
      {/* Noise Filter for cinematic feel */}
      <div className="noise-overlay" />

      {/* Global Background Video - Extremely subtle texture with Pink Overlay */}
      <div className="fixed inset-0 -z-50 overflow-hidden opacity-30 pointer-events-none">
        <video
          className="w-full h-full object-cover grayscale opacity-50"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://videos.pexels.com/video-files/5495781/5495781-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#FFF0F5]/80 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[#FFF0F5]/80"></div>
      </div>

      <Navbar />
      <Hero />
      <main className="relative z-10">
        <TrendingSection />
        <CategoryShowcase />
        <ProductGrid />
        <VideoSection />
        <ExclusiveCollection />
        <Gifting />
        <Features />
        <Testimonials />
        <TrustBadges />
      </main>
      <Footer />
      <AIConcierge />
    </div>
  );
}

export default App;