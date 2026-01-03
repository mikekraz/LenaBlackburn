
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-base-navy text-base-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h4 className="text-2xl font-serif font-bold tracking-tighter">
              LENA <span className="text-base-gold">BLACKBURNE</span>
            </h4>
            <p className="text-base-cream/60 text-sm leading-relaxed">
              Preserving the integrity of the game through nearly a century of tradition. Hand-harvested, ethically sourced, and MLB approved.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG'].map(s => (
                <a key={s} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-xs font-bold hover:bg-base-gold hover:text-base-navy transition-all">
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h5 className="font-sans font-bold uppercase tracking-widest text-sm text-base-gold">Shop</h5>
            <ul className="space-y-3 text-base-cream/70 text-sm">
              <li><a href="#" className="hover:text-base-gold transition-colors">Individual Tins</a></li>
              <li><a href="#" className="hover:text-base-gold transition-colors">Clubhouse Tubs</a></li>
              <li><a href="#" className="hover:text-base-gold transition-colors">Institutional Pails</a></li>
              <li><a href="#" className="hover:text-base-gold transition-colors">Merchandise</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="font-sans font-bold uppercase tracking-widest text-sm text-base-gold">Resources</h5>
            <ul className="space-y-3 text-base-cream/70 text-sm">
              <li><a href="#" className="hover:text-base-gold transition-colors">How to Rub a Ball</a></li>
              <li><a href="#" className="hover:text-base-gold transition-colors">MLB Rulebook</a></li>
              <li><a href="#" className="hover:text-base-gold transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-base-gold transition-colors">Dealer Inquiries</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="font-sans font-bold uppercase tracking-widest text-sm text-base-gold">The Clubhouse Letter</h5>
            <p className="text-sm text-base-cream/60">Get historical facts, training tips, and early access to drops.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-base-gold transition-colors"
              />
              <button className="absolute right-2 top-2 px-4 py-1.5 bg-base-gold text-base-navy text-xs font-bold uppercase rounded hover:bg-white transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-base-cream/40 font-bold">
          <p>© 2024 LENA BLACKBURNE BASEBALL RUBBING MUD. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-base-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-base-cream transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
