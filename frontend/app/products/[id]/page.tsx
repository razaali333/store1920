'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { productsApi } from '@/lib/api';
import { useCart } from '@/lib/CartContext';
import Loading from '@/components/Loading';
import ErrorMessage from '@/components/ErrorMessage';

export default function ProductDetail() {
  const params = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await productsApi.getById(Number(params.id));
        setProduct(response.data || null);
      } catch (err: any) {
        setError(err.response?.data?.error?.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [params.id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!product) return <ErrorMessage message="Product not found" />;

  // Convert price to number - ADD THIS LINE
  const price = Number(product.price);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center text-primary-700 hover:text-primary-800 font-medium mb-8 group">
        <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        
        <div className="relative h-[500px] rounded-2xl overflow-hidden bg-gray-50 shadow-xl">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-3">
            {product.category}
          </span>
          
          <h1 className="text-4xl font-display font-bold text-dark-900 mb-4">
            {product.name}
          </h1>

          <div className="text-4xl font-bold text-dark-900 mb-6">
            ${price.toFixed(2)}
          </div>

          <p className="text-dark-600 leading-relaxed mb-8 text-lg">
            {product.description}
          </p>

          <div className="flex items-center gap-3 mb-8 p-4 bg-gray-50 rounded-lg">
            <span className="text-dark-700 font-medium">Availability:</span>
            <span className={`font-semibold ${product.stock > 10 ? 'text-green-600' : 'text-amber-600'}`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="mb-8">
              <label className="block text-dark-700 font-medium mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-primary-400 hover:bg-primary-50 flex items-center justify-center font-semibold transition-all"
                >
                  −
                </button>
                <span className="text-2xl font-semibold w-16 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-primary-400 hover:bg-primary-50 flex items-center justify-center font-semibold transition-all"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex-1 ${added ? 'bg-green-600 hover:bg-green-700' : ''} ${product.stock === 0 ? '' : 'btn-primary'}`}
            >
              {product.stock === 0 ? 'Out of Stock' : added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
            
            <Link href="/cart" className="btn-secondary">
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}