import axios from 'axios';
import { Product, Order, ApiResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const productsApi = {
  getAll: async (params?: { 
    category?: string; 
    search?: string;
    minPrice?: string;
    maxPrice?: string;
    inStock?: string;
    sort?: string;
  }) => {
    const { data } = await api.get<ApiResponse<Product[]>>('/api/products', { params });
    return data;
  },
  
  getById: async (id: number) => {
    const { data } = await api.get<ApiResponse<Product>>(`/api/products/${id}`);
    return data;
  },
  
  getCategories: async () => {
    const { data } = await api.get<ApiResponse<string[]>>('/api/products/categories');
    return data;
  },
};

export const ordersApi = {
  create: async (order: Order) => {
    const { data } = await api.post<ApiResponse<Order>>('/api/orders', order);
    return data;
  },
  
  getById: async (id: number) => {
    const { data } = await api.get<ApiResponse<Order>>(`/api/orders/${id}`);
    return data;
  },
};

export default api;