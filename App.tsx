
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import ProductList from './components/ProductList';
import CartDrawer from './components/CartDrawer';
import ScienceSection from './components/ScienceSection';
import Footer from './components/Footer';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Smooth scroll implementation for anchor links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          target?.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-base-gold selection:text-base-navy">
      <Navbar onCartClick={() => setIsCartOpen(true)} cartCount={cartCount} />
      
      <main>
        <Hero />
        
        {/* Heritage Trust Marks */}
        <div className="bg-base-navy py-8 overflow-hidden whitespace-nowrap border-y border-base-gold/20">
          <div className="flex animate-[scroll_40s_linear_infinite] gap-20 items-center opacity-30">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-base-cream font-serif text-2xl font-bold italic tracking-tighter">
                OFFICIALLY SANCTIONED BY MAJOR LEAGUE BASEBALL • SINCE 1938 • THE GOLD STANDARD • MADE IN USA •
              </span>
            ))}
          </div>
        </div>

        <Timeline />
        
        <ScienceSection />
        
        <ProductList onAddToCart={addToCart} />

        {/* Testimonials / Social Proof Section */}
        <section id="community" className="py-24 bg-base-navy text-base-cream overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-sans font-bold uppercase tracking-[0.4em] text-base-gold mb-4">Voices from the Dugout</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold">Preferred by Professionals</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { quote: "Every single ball I throw has been touched by Lena Blackburne. It’s part of the ritual, part of the game.", author: "Pro Reliever", role: "12 Seasons MLB" },
                { quote: "Without the mud, the new balls are like ice. This is the only thing that gives us the grip we need.", author: "Clubhouse Manager", role: "East Division" },
                { quote: "It’s incredible that after almost 100 years, nothing has ever come close to replacing it.", author: "Pitching Coach", role: "All-Star Veteran" }
              ].map((t, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-2xl space-y-6 flex flex-col justify-between">
                  <p className="text-xl font-serif italic text-base-cream/80 leading-relaxed">"{t.quote}"</p>
                  <div>
                    <h5 className="font-bold text-base-gold">{t.author}</h5>
                    <p className="text-xs uppercase tracking-widest text-base-cream/40">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        onRemove={removeFromCart} 
      />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
};

export default App;
