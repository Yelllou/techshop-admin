import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: 8,
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
    }}>
      <h3 style={{ margin: 0 }}>{product.name}</h3>
      <p style={{ margin: 0, color: '#666' }}>{product.description}</p>
      <span style={{ fontSize: 13, color: '#888' }}>Категория: {product.category}</span>
      <strong>{product.price.toLocaleString('ru-RU')} ₽</strong>
      <span>Остаток: {product.stock}</span>
      <span style={{ color: product.isActive ? 'green' : 'red' }}>
        {product.isActive ? 'В продаже' : 'Снят с продажи'}
      </span>
    </div>
  );
}