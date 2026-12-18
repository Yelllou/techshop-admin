import { useEffect, useState } from 'react';
import type { Product } from '../types/product';
import { getProductsMock } from '../mocks/products';
import Header from '../components/Header';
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
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Header />

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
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
      </main>
    </div>
  );
}