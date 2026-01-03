
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white overflow-hidden flex flex-col h-full border border-brand-mud/10 hover:border-brand-leather/30 transition-all duration-500 shadow-sm hover:shadow-2xl">
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-cream">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.badge && (
          <div className="absolute top-4 left-4 bg-brand-navy text-brand-cream px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
            {product.badge}
          </div>
        )}
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <span className="text-brand-mud/60 uppercase tracking-widest text-[10px] font-bold mb-2">
          {product.size}
        </span>
        <h3 className="text-2xl text-brand-navy mb-3 group-hover:text-brand-leather transition-colors">
          {product.name}
        </h3>
        <p className="text-brand-slate/70 text-sm leading-relaxed mb-6 line-clamp-2">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-medium text-brand-navy">
            ${product.price.toFixed(2)}
          </span>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-brand-navy text-brand-cream p-3 hover:bg-brand-leather transition-colors duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
