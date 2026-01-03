
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ChatAssistant from './components/ChatAssistant';
import { PRODUCTS, TIMELINE } from './constants';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-cream selection:bg-brand-leather/30">
      <Navbar onCartClick={() => setIsCartOpen(true)} cartCount={cart.length} />
      
      <main>
        <Hero />

        {/* Trust Strip */}
        <section className="bg-brand-navy py-12 border-t border-brand-leather/20">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <span className="text-brand-leather text-4xl mb-2">30</span>
              <p className="text-brand-cream/60 uppercase tracking-widest text-[10px] font-bold">Used by every MLB team</p>
            </div>
            <div className="flex flex-col items-center border-y md:border-y-0 md:border-x border-brand-cream/10 py-8 md:py-0">
              <span className="text-brand-leather text-4xl mb-2">1938</span>
              <p className="text-brand-cream/60 uppercase tracking-widest text-[10px] font-bold">In continuous use</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-brand-leather text-4xl mb-2">∞</span>
              <p className="text-brand-cream/60 uppercase tracking-widest text-[10px] font-bold">Hand-Harvested Heritage</p>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section id="shop" className="py-24 bg-brand-cream">
          <div className="container mx-auto px-6">
            <div className="mb-16 text-center">
              <span className="text-brand-leather uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Official Store</span>
              <h2 className="text-4xl md:text-6xl text-brand-navy mb-6">Equip Your Clubhouse</h2>
              <p className="text-brand-slate/70 max-w-2xl mx-auto italic accent-script text-xl">
                "The mud that makes the game possible."
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PRODUCTS.map(p => (
                <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 bg-[#F5F2EC]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="w-full md:w-1/2">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200" 
                    alt="Vintage Baseball" 
                    className="w-full shadow-2xl rounded-sm border-8 border-white"
                  />
                  <div className="absolute -bottom-10 -right-10 bg-brand-navy p-10 hidden lg:block">
                    <p className="text-brand-cream text-3xl italic serif">The Secret in the Soil</p>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-8">
                <span className="text-brand-leather uppercase tracking-[0.3em] text-xs font-bold block">Our Origin</span>
                <h2 className="text-4xl md:text-6xl text-brand-navy leading-tight">Hand-Harvested <br />Since 1938</h2>
                <p className="text-brand-slate/80 text-lg leading-relaxed">
                  Deep in the tributaries of the Delaware River lies a secret. A specific stretch of mud, rich in silt and consistency, that hasn't changed in nearly a century. This isn't just dirt; it's a precisely balanced abrasive that has protected every pitcher's grip and every hitter's safety since before World War II.
                </p>
                <p className="text-brand-slate/80 text-lg leading-relaxed italic accent-script border-l-2 border-brand-leather pl-6 py-2">
                  "It takes the shine off without making it dark. It gives you the feel of a ball that's been in play for three innings, right out of the box."
                </p>
                <button className="text-brand-navy font-bold uppercase tracking-widest text-sm border-b-2 border-brand-leather pb-1 hover:text-brand-leather transition-colors">
                  Explore the Timeline
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works / Education */}
        <section className="py-24 bg-brand-navy text-brand-cream overflow-hidden relative">
          <div className="container mx-auto px-6">
             <div className="text-center mb-20">
                <h2 className="text-4xl md:text-6xl mb-6">Preparation is Everything</h2>
                <p className="text-brand-cream/60 max-w-xl mx-auto">See how Lena Blackburne transforms a slick, new MLB ball into a ready-for-play instrument.</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-white/5 p-12 backdrop-blur-sm border border-white/10 group hover:border-brand-leather/40 transition-all duration-500">
                    <h3 className="text-2xl mb-6 flex items-center gap-4">
                        <span className="text-brand-leather text-4xl">01.</span>
                        Remove the Factory Sheen
                    </h3>
                    <p className="text-brand-cream/70 leading-relaxed mb-8">New baseballs from the factory have a slippery "pearlescent" coating. Without rubbing, the ball is nearly impossible to grip at 100mph.</p>
                    <div className="aspect-video bg-brand-mud/30 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1591337676887-a217a6970c8a?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="New ball" />
                    </div>
                </div>
                <div className="bg-white/5 p-12 backdrop-blur-sm border border-white/10 group hover:border-brand-leather/40 transition-all duration-500">
                    <h3 className="text-2xl mb-6 flex items-center gap-4">
                        <span className="text-brand-leather text-4xl">02.</span>
                        The Perfect Tackiness
                    </h3>
                    <p className="text-brand-cream/70 leading-relaxed mb-8">Rubbing mud adds a subtle tackiness that feels natural. It doesn't stain the ball dark or ruin the leather; it enhances its soul.</p>
                    <div className="aspect-video bg-brand-mud/30 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1544049187-ad429ca7718d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Rubbed ball" />
                    </div>
                </div>
             </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-24 bg-brand-cream">
           <div className="container mx-auto px-6 text-center">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40">
                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/a/a6/Major_League_Baseball_logo.svg/1200px-Major_League_Baseball_logo.svg.png" className="h-12 object-contain mx-auto grayscale invert" alt="MLB" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/National_League_Logo.svg/1200px-National_League_Logo.svg.png" className="h-12 object-contain mx-auto grayscale invert" alt="NL" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/American_League_Logo.svg/1200px-American_League_Logo.svg.png" className="h-12 object-contain mx-auto grayscale invert" alt="AL" />
                <img src="https://images.unsplash.com/photo-1516733968668-dbdce39c46ef?auto=format&fit=crop&q=80&w=200" className="h-12 object-contain mx-auto grayscale invert" alt="Generic" />
              </div>
              <div className="mt-20">
                <blockquote className="text-3xl md:text-4xl text-brand-navy serif italic max-w-4xl mx-auto leading-relaxed">
                   "If you're playing baseball in America, and you're playing at a high level, you're using this mud. It's the silent partner of every great pitching performance in history."
                </blockquote>
                <p className="mt-8 text-brand-leather uppercase tracking-widest text-xs font-bold">— Baseball Lore Magazine</p>
              </div>
           </div>
        </section>
      </main>

      <footer className="bg-brand-navy text-brand-cream pt-24 pb-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <h2 className="text-3xl mb-6">Lena Blackburne</h2>
              <p className="text-brand-cream/60 max-w-sm mb-8">Honor the history. Respect the ritual. Carry on the tradition of the game with the only mud trusted by the pros.</p>
              <div className="flex gap-4">
                <a href="#" className="text-brand-leather hover:text-brand-cream transition-colors uppercase tracking-widest text-[10px] font-bold">Instagram</a>
                <a href="#" className="text-brand-leather hover:text-brand-cream transition-colors uppercase tracking-widest text-[10px] font-bold">Archive</a>
                <a href="#" className="text-brand-leather hover:text-brand-cream transition-colors uppercase tracking-widest text-[10px] font-bold">History</a>
              </div>
            </div>
            <div>
              <h4 className="text-brand-leather uppercase tracking-widest text-xs font-bold mb-6">Shop</h4>
              <ul className="space-y-4 text-brand-cream/60 text-sm">
                <li><a href="#" className="hover:text-brand-cream transition-colors">Clubhouse Supply</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">Individual Tins</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">Apparel</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">Subscriptions</a></li>
              </ul>
            </div>
            <div>
               <h4 className="text-brand-leather uppercase tracking-widest text-xs font-bold mb-6">Inquiry</h4>
               <ul className="space-y-4 text-brand-cream/60 text-sm">
                <li><a href="#" className="hover:text-brand-cream transition-colors">League Sales</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">The Family</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">Shipping</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-brand-cream/30 text-[10px] uppercase tracking-widest">© 2024 Lena Blackburne Rubbing Mud. All Rights Reserved.</p>
            <p className="text-brand-cream/30 text-[10px] uppercase tracking-widest">Major League Baseball and its logos are property of MLB Properties, Inc.</p>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden">
          <div className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute top-0 right-0 h-full w-full max-w-md bg-brand-cream shadow-2xl flex flex-col">
            <div className="p-8 border-b border-brand-mud/10 flex justify-between items-center bg-brand-navy text-brand-cream">
              <div>
                <h3 className="text-2xl">Your Bag</h3>
                <p className="text-brand-leather text-[10px] uppercase tracking-widest">Preparing for the game</p>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-brand-cream hover:text-brand-leather">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-brand-mud/40 italic accent-script text-2xl">The bag is empty, son.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 text-brand-navy border-b border-brand-leather uppercase tracking-widest text-xs font-bold pb-1"
                  >
                    Go to the Shop
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} className="w-20 h-24 object-cover" alt={item.name} />
                    <div className="flex-grow">
                      <h4 className="text-brand-navy font-bold">{item.name}</h4>
                      <p className="text-brand-mud/60 text-xs uppercase tracking-widest mt-1">{item.size}</p>
                      <div className="flex justify-between items-center mt-4">
                        <span className="text-sm font-medium">${item.price.toFixed(2)} × {item.quantity}</span>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-800 text-[10px] uppercase font-bold tracking-widest underline">Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 bg-white border-t border-brand-mud/10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-brand-mud uppercase tracking-widest text-xs font-bold">Subtotal</span>
                  <span className="text-2xl text-brand-navy">${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-brand-navy text-brand-cream py-5 uppercase tracking-[0.2em] font-bold text-sm hover:bg-brand-leather transition-all">
                  Proceed to Checkout
                </button>
                <div className="mt-4 flex justify-center gap-4 grayscale opacity-40">
                  <span className="text-[10px] font-bold"> Pay</span>
                  <span className="text-[10px] font-bold">G Pay</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <ChatAssistant />
    </div>
  );
};

export default App;
