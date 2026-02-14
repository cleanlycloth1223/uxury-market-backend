
import React from 'react';

interface HeroProps {
  onShopClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-pink-50">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
          <svg viewBox="0 0 500 500" className="h-full w-full fill-rose-300">
            <path d="M410,250C410,340,340,410,250,410C160,410,90,340,90,250C90,160,160,90,250,90C340,90,410,160,410,250Z" />
          </svg>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid md:grid-cols-2 items-center gap-12">
        <div className="animate-fade-in space-y-6">
          <span className="text-rose-500 font-medium tracking-[0.2em] uppercase text-sm">Luxury Redefined</span>
          <h1 className="text-6xl md:text-7xl font-serif text-rose-900 font-bold leading-tight">
            Discover the <br /> <span className="text-rose-400 italic font-medium">Beauty</span> of Seham
          </h1>
          <p className="text-gray-600 text-lg max-w-md leading-relaxed">
            Unveiling a new era of feminine elegance. Curated luxury items designed to make you feel extraordinary every single day.
          </p>
          <div className="flex gap-4 pt-4">
            <button 
              onClick={onShopClick}
              className="rose-gold-gradient text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-rose-200 hover:scale-105 transition-transform"
            >
              Shop Collection
            </button>
            <button 
              onClick={() => alert("The Seham Narrative: Founded on the principles of grace and AI-driven craftsmanship, Seham is your global portal to bespoke luxury.")}
              className="bg-white border border-rose-100 text-rose-900 px-8 py-4 rounded-full font-bold hover:bg-rose-50 transition-colors"
            >
              Our Story
            </button>
          </div>
        </div>
        
        <div className="hidden md:block relative">
          <div className="relative z-10 w-full max-w-md mx-auto aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/50">
             <img src="https://picsum.photos/seed/fashion-hero/800/1200" alt="Luxury Fashion" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-rose-100/50 rounded-full blur-3xl"></div>
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-pink-100/50 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
