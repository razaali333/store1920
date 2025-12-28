'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/CartContext';

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-3xl font-display font-bold text-dark-900 mb-3">Your cart is empty</h2>
        <p className="text-dark-600 mb-8">Discover our collection and find something you love</p>
        <Link href="/" className="btn-primary inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-display font-bold text-dark-900 mb-10">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            // Convert price to number
            const price = Number(item.product.price);
            
            return (
              <div key={item.product.id} className="card p-6 flex gap-6">
                <div className="relative w-28 h-28 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                  <Image src={item.product.image_url} alt={item.product.name} fill className="object-cover" />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <Link href={`/products/${item.product.id}`} className="text-lg font-semibold text-dark-900 hover:text-primary-700 transition-colors">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-dark-500 mt-1">{item.product.category}</p>
                  </div>
                  
                  <div className="flex items-center gap-3 mt-3">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-8 h-8 rounded border border-gray-200 hover:border-primary-400 hover:bg-primary-50 flex items-center justify-center transition-all">
                      −
                    </button>
                    <span className="w-10 text-center font-semibold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} disabled={item.quantity >= item.product.stock} className="w-8 h-8 rounded border border-gray-200 hover:border-primary-400 hover:bg-primary-50 flex items-center justify-center transition-all disabled:opacity-50">
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 hover:text-red-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                  
                  <div>
                    <p className="text-sm text-dark-600">Unit: ${price.toFixed(2)}</p>
                    <p className="text-xl font-bold text-dark-900 mt-1">${(price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-2xl font-display font-bold text-dark-900 mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
              <div className="flex justify-between text-dark-600">
                <span>Subtotal</span>
                <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-dark-600">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
            </div>
            
            <div className="flex justify-between text-xl font-bold text-dark-900 mb-6">
              <span>Total</span>
              <span className="text-primary-700">${getTotalPrice().toFixed(2)}</span>
            </div>

            <button onClick={() => router.push('/checkout')} className="btn-primary w-full mb-4">
              Proceed to Checkout
            </button>

            <Link href="/" className="block text-center text-primary-700 hover:text-primary-800 font-medium">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}