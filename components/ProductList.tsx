
import React, { useState } from 'react';
import { PRODUCTS, Icons } from '../constants';
import { Product } from '../types';

interface ProductListProps {
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ onAddToCart }) => {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'Personal', 'Professional', 'Institutional', 'Merch'];

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <section id="shop" className="py-24 bg-base-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-sm font-sans font-bold uppercase tracking-[0.4em] text-base-dirt">The Collection</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-base-navy">Equip Your Clubhouse</h3>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-widest border transition-all ${
                  filter === cat 
                  ? 'bg-base-navy text-base-cream border-base-navy' 
                  : 'bg-transparent text-base-navy border-base-navy/20 hover:border-base-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="group bg-white border border-base-navy/5 p-4 rounded-xl shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative aspect-square overflow-hidden rounded-lg mb-6 bg-base-cream">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {product.isBundle && (
                  <span className="absolute top-4 right-4 bg-base-gold text-base-navy text-[10px] font-bold px-3 py-1 uppercase tracking-widest shadow-lg">
                    Best Value
                  </span>
                )}
                <button 
                  onClick={() => onAddToCart(product)}
                  className="absolute bottom-4 left-4 right-4 bg-base-navy text-base-cream py-3 font-bold uppercase tracking-widest text-xs opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:bg-base-mud"
                >
                  Add to Cart
                </button>
              </div>
              
              <div className="space-y-2 px-2 pb-2">
                <div className="flex justify-between items-start">
                  <h4 className="text-lg font-serif font-bold text-base-navy">{product.name}</h4>
                  <span className="text-base-navy font-bold">${product.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-base-navy/60 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
