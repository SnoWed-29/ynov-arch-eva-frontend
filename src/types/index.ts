export interface User {
  id: string;
  email: string;
  role: "customer" | "admin";
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  stock_quantity: number;
  category_id: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  total_amount: string;
  status: string;
  created_at: string;
}