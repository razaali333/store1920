'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ordersApi } from '@/lib/api';
import Loading from '@/components/Loading';
import ErrorMessage from '@/components/ErrorMessage';

interface OrderDetails {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  total_amount: number;
  status: string;
  created_at: string;
  items: Array<{
    product_id: number;
    product_name: string;
    quantity: number;
    price: number;
  }>;
}

export default function OrderSuccessPage() {
  const params = useParams();
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response = await ordersApi.getById(Number(params.id));
        setOrder(response.data as OrderDetails);
      } catch (err: any) {
        setError(err.response?.data?.error?.message || 'Failed to load order');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [params.id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!order) return <ErrorMessage message="Order not found" />;

  // Convert prices to numbers
  const totalAmount = Number(order.total_amount);

  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
      
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl font-display font-bold text-dark-900 mb-3">Order Confirmed!</h1>
        <p className="text-lg text-dark-600">Thank you for your purchase. A confirmation email has been sent.</p>
      </div>

      <div className="card p-8 mb-6">
        <h2 className="text-2xl font-display font-bold text-dark-900 mb-6">Order Details</h2>
        
        <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b border-gray-200">
          <div>
            <p className="text-sm text-dark-500 mb-1">Order ID</p>
            <p className="font-semibold text-dark-900">#{order.id}</p>
          </div>
          <div>
            <p className="text-sm text-dark-500 mb-1">Status</p>
            <p className="font-semibold text-dark-900 capitalize">{order.status}</p>
          </div>
          <div>
            <p className="text-sm text-dark-500 mb-1">Date</p>
            <p className="font-semibold text-dark-900">{new Date(order.created_at).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-sm text-dark-500 mb-1">Total</p>
            <p className="font-bold text-primary-700 text-lg">${totalAmount.toFixed(2)}</p>
          </div>
        </div>

        <div className="mb-8 pb-8 border-b border-gray-200">
          <h3 className="font-semibold text-dark-900 mb-3">Shipping Address</h3>
          <p className="text-dark-700 leading-relaxed">{order.customer_name}</p>
          <p className="text-dark-700">{order.customer_email}</p>
          {order.customer_phone && <p className="text-dark-700">{order.customer_phone}</p>}
          <p className="text-dark-700 mt-2 whitespace-pre-line">{order.shipping_address}</p>
        </div>

        <div>
          <h3 className="font-semibold text-dark-900 mb-4">Order Items</h3>
          <div className="space-y-3">
            {order.items.map((item, index) => {
              // Convert price to number
              const price = Number(item.price);
              
              return (
                <div key={index} className="flex justify-between items-start p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-dark-900">{item.product_name}</p>
                    <p className="text-sm text-dark-500 mt-1">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-dark-900">${(price * item.quantity).toFixed(2)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link href="/" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}