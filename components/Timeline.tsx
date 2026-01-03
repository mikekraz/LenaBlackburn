
import React from 'react';
import { TIMELINE } from '../constants';

const Timeline: React.FC = () => {
  return (
    <section id="heritage" className="py-24 bg-base-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-sans font-bold uppercase tracking-[0.4em] text-base-dirt mb-4">The Legacy</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-base-navy">A Century of Authenticity</h3>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-base-gold/30"></div>

          <div className="space-y-24 md:space-y-32">
            {TIMELINE.map((event, idx) => (
              <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
                <div className="flex-1 w-full">
                  <div className="relative group overflow-hidden rounded-lg shadow-2xl">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-base-navy/20 group-hover:bg-transparent transition-all"></div>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-base-gold shadow-[0_0_15px_rgba(197,160,89,0.8)] z-10 border-4 border-base-cream"></div>

                <div className="flex-1 w-full space-y-4">
                  <span className="text-6xl font-serif font-bold text-base-gold/20">{event.year}</span>
                  <h4 className="text-3xl font-serif font-bold text-base-navy">{event.title}</h4>
                  <p className="text-lg text-base-navy/70 font-sans leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
