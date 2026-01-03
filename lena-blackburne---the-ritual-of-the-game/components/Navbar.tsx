
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick, cartCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-brand-navy py-4 shadow-xl' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <a href="#" className="text-brand-cream font-medium hover:text-brand-leather transition-colors uppercase tracking-widest text-xs hidden md:block">The Story</a>
          <a href="#shop" className="text-brand-cream font-medium hover:text-brand-leather transition-colors uppercase tracking-widest text-xs hidden md:block">Shop</a>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <h1 className="text-brand-cream text-2xl md:text-3xl font-bold tracking-tighter leading-none">
            LENA BLACKBURNE
          </h1>
          <p className="text-brand-leather text-[10px] uppercase tracking-[0.3em] font-medium hidden md:block">EST. 1938</p>
        </div>

        <div className="flex items-center space-x-6">
          <button 
            onClick={onCartClick}
            className="relative group text-brand-cream"
          >
            <span className="uppercase tracking-widest text-xs font-medium mr-2 hidden md:inline-block">Bag</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-leather text-brand-navy text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
