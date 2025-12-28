export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  stock: number;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id?: number;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  shipping_address: string;
  items: { product_id: number; quantity: number }[];
  total_amount?: number;
  status?: string;
  created_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  message?: string;
  error?: { message: string };
}
