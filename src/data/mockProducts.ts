import type { Product } from '../types/product';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15',
    description: 'Смартфон Apple, 128 ГБ',
    category: 'Смартфоны',
    price: 79990,
    stock: 12,
    createdAt: '2025-01-10',
    isActive: true,
  },
  {
    id: '2',
    name: 'MacBook Air M2',
    description: 'Ноутбук Apple, 13 дюймов',
    category: 'Ноутбуки',
    price: 119990,
    stock: 5,
    createdAt: '2025-02-15',
    isActive: true,
  },
  {
    id: '3',
    name: 'Samsung TV 55"',
    description: 'Телевизор 4K',
    category: 'ТВ',
    price: 54990,
    stock: 0,
    createdAt: '2025-03-01',
    isActive: false,
  },
];