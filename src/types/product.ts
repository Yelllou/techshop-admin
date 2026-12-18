export type Category = 'Смартфоны' | 'Ноутбуки' | 'ТВ' | 'Аксессуары';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  stock: number;
  createdAt: string;
  isActive: boolean;
}