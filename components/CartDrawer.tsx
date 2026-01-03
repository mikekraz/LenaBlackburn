
import React from 'react';
import { Icons } from '../constants';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-base-navy/60 backdrop-blur-sm z-[100] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-base-cream z-[110] shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-base-navy/10 flex justify-between items-center bg-base-navy text-base-cream">
            <h2 className="text-xl font-serif font-bold">Your Clubhouse Gear</h2>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Icons.Close />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-base-navy/5 flex items-center justify-center">
                  <Icons.Cart />
                </div>
                <p className="text-base-navy/60 font-medium italic">Your cart is as clean as a factory ball.</p>
                <button 
                  onClick={onClose}
                  className="text-base-gold font-bold uppercase tracking-widest text-xs hover:underline"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className="flex gap-4 group">
                  <div className="w-20 h-20 bg-white rounded-lg overflow-hidden flex-shrink-0 border border-base-navy/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between">
                      <h4 className="font-serif font-bold text-base-navy leading-tight">{item.name}</h4>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-base-navy/30 hover:text-red-500 transition-colors"
                      >
                        <Icons.Close />
                      </button>
                    </div>
                    <p className="text-xs text-base-navy/50">{item.category} • Qty: {item.quantity}</p>
                    <p className="font-bold text-base-navy">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-base-navy/10 bg-white space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-base-navy/60 font-medium">Subtotal</span>
                <span className="text-2xl font-serif font-bold text-base-navy">${total.toFixed(2)}</span>
              </div>
              <p className="text-[10px] text-base-navy/40 uppercase tracking-widest text-center">
                Shipping and taxes calculated at checkout
              </p>
              <button className="w-full bg-base-navy text-base-cream py-4 font-bold uppercase tracking-[0.2em] text-sm hover:bg-base-mud transition-all shadow-xl">
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
