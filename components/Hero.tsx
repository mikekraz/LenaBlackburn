
import React from 'react';
import { Icons } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1543160401-443360b0938c?q=80&w=2070&auto=format&fit=crop" 
          alt="Baseball and Mud" 
          className="w-full h-full object-cover filter brightness-[0.3] contrast-[1.2] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-base-navy/40 via-transparent to-base-navy"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8">
        <div className="inline-block px-4 py-1.5 bg-base-gold/20 backdrop-blur-md border border-base-gold/40 rounded-full mb-4">
          <span className="text-base-gold font-sans font-bold uppercase tracking-[0.3em] text-[10px]">
            The Original Standard Since 1938
          </span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-serif font-bold text-base-cream leading-tight">
          Grip the <span className="italic text-base-gold">Game</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-base-cream/80 font-sans max-w-3xl mx-auto leading-relaxed font-light">
          The only officially sanctioned mud used by <span className="font-semibold text-white">Major League Baseball</span> to remove shine and provide professional control.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <a href="#shop" className="group flex items-center gap-3 bg-base-gold text-base-navy px-10 py-5 font-bold uppercase tracking-widest text-sm transition-all hover:pr-12 shadow-2xl">
            Shop the Collection
            <Icons.ArrowRight />
          </a>
          <a href="#heritage" className="px-10 py-5 font-bold uppercase tracking-widest text-sm text-base-cream border border-base-cream/30 hover:bg-white/10 transition-all backdrop-blur-md">
            Our Heritage
          </a>
        </div>
      </div>

      {/* Decorative texture overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 vintage-texture z-0"></div>
    </section>
  );
};

export default Hero;
