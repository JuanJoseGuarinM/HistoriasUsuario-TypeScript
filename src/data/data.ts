import { Product, User } from '../interfaces/types';

export const products: Product[] = Array.from({ length: 15 }, (_, i) => ({
  sku: `PROD-00${i + 1}`,
  name: `Producto Tecnológico ${i + 1}`,
  brand: "GenericBrand",
  quantity: Math.floor(Math.random() * 50),
  price: 100 + (i * 10),
  isActive: true,
  category: i % 2 === 0 ? "Electronics" : "Home",
  imageUrl: `https://picsum.photos/200?random=${i}`,
  createdAt: new Date().toISOString(),
  description: "Descripción de prueba para el producto."
}));

export const users: User[] = Array.from({ length: 5 }, (_, i) => ({
  id: `USR-0${i + 1}`,
  fullName: `Usuario Ejemplo ${i + 1}`,
  email: `user${i + 1}@example.com`,
  isActive: true,
  role: i === 0 ? 'admin' : 'customer',
  address: { street: "Calle Falsa 123", city: "Medellín", zipCode: "05001" },
  createdAt: new Date().toISOString()
}));