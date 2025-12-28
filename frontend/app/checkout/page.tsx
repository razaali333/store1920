'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCart } from '@/lib/CartContext';
import { ordersApi } from '@/lib/api';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getTotalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    shipping_address: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await ordersApi.create({
        ...formData,
        items: cart.map(item => ({ product_id: item.product.id, quantity: item.quantity })),
      });
      
      if (response.success && response.data) {
        clearCart();
        router.push(`/order-success/${response.data.id}`);
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-display font-bold text-dark-900 mb-4">Your cart is empty</h2>
        <p className="text-dark-600 mb-8">Add items before checking out</p>
        <button onClick={() => router.push('/')} className="btn-primary">Browse Products</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-display font-bold text-dark-900 mb-10">Checkout</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-6 flex items-center gap-3">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="card p-8">
            <h2 className="text-2xl font-display font-bold text-dark-900 mb-6">Shipping Information</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-dark-700 mb-2">Full Name *</label>
                <input type="text" name="customer_name" required value={formData.customer_name} onChange={handleChange} className="input-field" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-dark-700 mb-2">Email Address *</label>
                <input type="email" name="customer_email" required value={formData.customer_email} onChange={handleChange} className="input-field" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-dark-700 mb-2">Phone Number</label>
                <input type="tel" name="customer_phone" value={formData.customer_phone} onChange={handleChange} className="input-field" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-dark-700 mb-2">Shipping Address *</label>
                <textarea name="shipping_address" required rows={3} value={formData.shipping_address} onChange={handleChange} className="input-field" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-8">
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-2xl font-display font-bold text-dark-900 mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="relative w-16 h-16 bg-gray-50 rounded-lg flex-shrink-0 overflow-hidden">
                    <Image src={item.product.image_url} alt={item.product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-dark-900 text-sm line-clamp-1">{item.product.name}</p>
                    <p className="text-xs text-dark-500 mt-1">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold text-dark-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2 mb-4">
              <div className="flex justify-between text-dark-600">
                <span>Subtotal</span>
                <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-dark-600">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
            </div>
            
            <div className="flex justify-between text-xl font-bold text-dark-900 pt-4 border-t border-gray-200">
              <span>Total</span>
              <span className="text-primary-700">${getTotalPrice().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
