export interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Address {
  street: string;
  city: string;
  zipCode: string;
}

export interface Product {
  sku: string;
  name: string;
  brand: string;
  quantity: number;
  price: number;
  isActive: boolean;
  category: string;
  imageUrl: string;
  createdAt: string;
  tags?: string[];
  dimensions?: Dimensions;
  description?: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  isActive: boolean;
  role: 'admin' | 'customer';
  address: Address;
  createdAt: string;
  description?: string;
}