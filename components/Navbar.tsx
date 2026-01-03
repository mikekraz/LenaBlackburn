
import React from 'react';
import { Icons } from '../constants';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick, cartCount }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-base-navy/95 backdrop-blur-sm text-base-cream border-b border-base-gold/20 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <div className="text-2xl font-serif font-bold tracking-tighter cursor-pointer">
              LENA <span className="text-base-gold">BLACKBURNE</span>
            </div>
            <div className="hidden md:flex space-x-8 font-sans text-sm uppercase tracking-widest font-semibold">
              <a href="#heritage" className="hover:text-base-gold transition-colors">Heritage</a>
              <a href="#science" className="hover:text-base-gold transition-colors">The Science</a>
              <a href="#shop" className="hover:text-base-gold transition-colors">Shop</a>
              <a href="#community" className="hover:text-base-gold transition-colors">Community</a>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={onCartClick}
              className="relative p-2 hover:bg-white/10 rounded-full transition-all group"
            >
              <Icons.Cart />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-base-gold text-base-navy text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-base-navy group-hover:scale-110 transition-transform">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="hidden sm:block bg-base-gold hover:bg-base-gold/90 text-base-navy px-6 py-2.5 font-bold uppercase tracking-wider text-xs transition-all transform hover:-translate-y-0.5 active:translate-y-0">
              Official Shop
            </button>
            <button className="md:hidden">
              <Icons.Menu />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
