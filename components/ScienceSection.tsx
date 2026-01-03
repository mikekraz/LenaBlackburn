
import React, { useState } from 'react';

const ScienceSection: React.FC = () => {
  const [isRubbed, setIsRubbed] = useState(false);

  return (
    <section id="science" className="py-24 bg-base-navy text-base-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-sm font-sans font-bold uppercase tracking-[0.4em] text-base-gold">Micro-Engineering</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold">Nature’s Perfect Grip</h3>
            <p className="text-lg text-base-cream/70 leading-relaxed font-light">
              Unlike synthetics, Lena Blackburne mud contains unique abrasive qualities found only in its secret Delaware River source. It removes the slick, factory-applied gloss without damaging the delicate leather of an MLB game ball.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Zero Shine", desc: "Instantly removes high-gloss finishes for better tracking." },
                { title: "Maximum Tack", desc: "Creates a surface that allows for pinpoint accuracy." },
                { title: "Natural pH", desc: "Maintains leather integrity for extended longevity." },
                { title: "Rule 4.01c", desc: "Fully compliant with all MLB equipment regulations." }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-lg hover:border-base-gold/40 transition-all group">
                  <h5 className="font-serif font-bold text-base-gold mb-2 group-hover:translate-x-1 transition-transform">{item.title}</h5>
                  <p className="text-sm text-base-cream/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center p-8 bg-base-gold/5 rounded-3xl border border-base-gold/20">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-base-gold">Interactive Preview</span>
              <p className="text-sm text-base-cream/50 mt-1">Experience the transformation</p>
            </div>

            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Ball */}
              <div className={`absolute inset-0 rounded-full transition-all duration-1000 overflow-hidden shadow-2xl ${isRubbed ? 'shadow-base-dirt/50' : 'shadow-white/20'}`}>
                <img 
                  src="https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=2070&auto=format&fit=crop" 
                  alt="Baseball"
                  className={`w-full h-full object-cover transition-all duration-1000 ${isRubbed ? 'brightness-50 sepia-[0.3] contrast-125' : 'brightness-125 saturate-50'}`}
                />
              </div>
              
              {/* Mud Texture Overlay */}
              <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${isRubbed ? 'opacity-40' : 'opacity-0'}`}>
                <img src="https://www.transparenttextures.com/patterns/natural-paper.png" className="w-full h-full object-cover invert" />
              </div>
            </div>

            <button 
              onClick={() => setIsRubbed(!isRubbed)}
              className="mt-12 px-8 py-3 bg-base-gold text-base-navy font-bold uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              {isRubbed ? 'Reset to Factory Shine' : 'Apply Lena Mud'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceSection;
