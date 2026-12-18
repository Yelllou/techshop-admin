import { useEffect, useState } from 'react';
import type { Product } from '../types/product';
import { getProductsMock } from '../mocks/products';
import ProductList from '../components/ProductList';

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getProductsMock().then((data) => {
      setProducts(data);
      setIsLoading(false);
    });
  }, []);

  return (
    <>
      <h1 style={{ marginBottom: 8 }}>TechShop Admin</h1>
      <p style={{ marginTop: 0, color: '#555' }}>
        Учёт товаров магазина техники: каталог, остатки и статистика.
      </p>

      <h2 style={{ marginTop: 32 }}>Товары</h2>

      {isLoading ? (
        <p>Загрузка...</p>
      ) : (
        <ProductList products={products} />
      )}
    </>
  );
}