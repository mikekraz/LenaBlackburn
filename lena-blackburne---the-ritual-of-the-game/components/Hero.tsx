
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-navy">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544049187-ad429ca7718d?auto=format&fit=crop&q=80&w=2000" 
          alt="Hands rubbing mud on a baseball" 
          className="w-full h-full object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/60"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <span className="text-brand-leather uppercase tracking-[0.4em] text-sm font-semibold mb-6 block animate-pulse">
          Official Rubbing Mud of Major League Baseball
        </span>
        <h1 className="text-5xl md:text-8xl text-brand-cream mb-8 leading-[1.1]">
          The Ritual <br className="hidden md:block" />
          <span className="italic">of the</span> Game.
        </h1>
        <p className="text-brand-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Trusted for nearly a century. Used by every Major League clubhouse to prepare every single ball that crosses home plate.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a 
            href="#shop" 
            className="bg-brand-leather text-brand-navy px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-brand-cream transition-all duration-300 w-full md:w-auto"
          >
            Shop Official Mud
          </a>
          <button className="border border-brand-cream/30 text-brand-cream px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-brand-cream/10 transition-all duration-300 w-full md:w-auto">
            Our Story
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-cream/40 flex flex-col items-center">
        <span className="uppercase tracking-[0.2em] text-[10px] mb-4">Scroll to Explore</span>
        <div className="w-px h-12 bg-brand-cream/20"></div>
      </div>
    </section>
  );
};

export default Hero;
