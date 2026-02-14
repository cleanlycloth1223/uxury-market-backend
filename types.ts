
export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
  STAFF = 'STAFF'
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  country: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  location?: string;
  preferredCurrency?: string;
  addresses?: Address[];
  orderHistory?: string[]; // IDs of orders
}

export interface Review {
  id: string;
  username: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  rating: number;
  tags: string[];
  reviews?: Review[];
}

export interface Order {
  id: string;
  userId: string;
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'shipped' | 'delivered' | 'returned';
  createdAt: string;
  trackingNumber?: string;
}

export interface CurrencyInfo {
  code: string;
  symbol: string;
  rate: number;
}

export interface GeoLocationState {
  country: string;
  currency: string;
  language: string;
}
