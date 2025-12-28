'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface OrderSummary {
  overview: {
    totalOrders: number;
    totalRevenue: number;
    ordersByStatus: {
      pending: number;
      processing: number;
      completed: number;
      cancelled: number;
    };
  };
  recentOrders: Array<{
    id: number;
    customer_name: string;
    total_amount: number;
    status: string;
    created_at: string;
    items_count: number;
  }>;
  topProducts: Array<{
    id: number;
    name: string;
    category: string;
    total_sold: number;
    total_revenue: number;
  }>;
  ordersByDate: Array<{
    date: string;
    count: number;
    revenue: number;
  }>;
}

export default function AdminDashboard() {
  const [summary, setSummary] = useState<OrderSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/admin/summary`);
      setSummary(response.data.data);
    } catch (err: any) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-dark-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="text-center text-red-600">{error || 'No data available'}</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-display font-bold text-dark-900 mb-2">Admin Dashboard</h1>
          <p className="text-dark-600">Order management and statistics</p>
        </div>
        <Link href="/" className="btn-secondary">
          Back to Store
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-dark-500">Total Orders</p>
            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-dark-900">{summary.overview.totalOrders}</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-dark-500">Total Revenue</p>
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-dark-900">${summary.overview.totalRevenue.toFixed(2)}</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-dark-500">Pending Orders</p>
            <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-dark-900">{summary.overview.ordersByStatus.pending || 0}</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-dark-500">Completed</p>
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-dark-900">{summary.overview.ordersByStatus.completed || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Orders */}
        <div className="card p-6">
          <h2 className="text-2xl font-display font-bold text-dark-900 mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {summary.recentOrders.slice(0, 5).map(order => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-semibold text-dark-900">#{order.id} - {order.customer_name}</p>
                  <p className="text-sm text-dark-500">
                    {order.items_count} items • {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-dark-900">${Number(order.total_amount).toFixed(2)}</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    order.status === 'completed' ? 'bg-green-100 text-green-700' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                    order.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Link href="/admin/orders" className="block text-center text-primary-700 hover:text-primary-800 font-medium mt-4">
            View All Orders →
          </Link>
        </div>

        {/* Top Products */}
        <div className="card p-6">
          <h2 className="text-2xl font-display font-bold text-dark-900 mb-4">Top Selling Products</h2>
          <div className="space-y-3">
            {summary.topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-dark-900">{product.name}</p>
                    <p className="text-sm text-dark-500">{product.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-dark-900">{product.total_sold} sold</p>
                  <p className="text-sm text-dark-500">${Number(product.total_revenue).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales Chart */}
      <div className="card p-6">
        <h2 className="text-2xl font-display font-bold text-dark-900 mb-4">Sales Last 7 Days</h2>
        <div className="space-y-4">
          {summary.ordersByDate.map(day => {
            const maxRevenue = Math.max(...summary.ordersByDate.map(d => Number(d.revenue)));
            const percentage = (Number(day.revenue) / maxRevenue) * 100;
            
            return (
              <div key={day.date}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-dark-700">{new Date(day.date).toLocaleDateString()}</span>
                  <span className="text-dark-900 font-semibold">{day.count} orders • ${Number(day.revenue).toFixed(2)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-primary-600 to-primary-700 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
