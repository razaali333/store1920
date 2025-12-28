'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { useCart } from '@/lib/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  // Convert price to number if it's a string
  const price = typeof product.price === 'string' ? parseFloat(product.price) : product.price;

  return (
    <Link href={`/products/${product.id}`}>
      <div className="card group h-full flex flex-col overflow-hidden">
        
        <div className="relative h-64 bg-gray-50 overflow-hidden">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {product.stock < 10 && product.stock > 0 && (
            <span className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
              Only {product.stock} left
            </span>
          )}
          
          {product.stock === 0 && (
            <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
              Out of Stock
            </span>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <div className="p-5 flex-1 flex flex-col">
          <span className="text-xs font-medium text-primary-600 uppercase tracking-wider mb-2">
            {product.category}
          </span>
          
          <h3 className="text-lg font-semibold text-dark-900 mb-2 line-clamp-1 group-hover:text-primary-700 transition-colors">
            {product.name}
          </h3>
          
          <p className="text-sm text-dark-600 mb-4 line-clamp-2 flex-1 leading-relaxed">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-2xl font-bold text-dark-900">
              ${price.toFixed(2)}
            </span>
            
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                product.stock === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:shadow-lg'
              }`}
            >
              {product.stock === 0 ? 'Sold Out' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}