import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{
      background: '#1e293b',
      color: '#fff',
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <strong>TechShop Admin</strong>
      <nav style={{ display: 'flex', gap: 16 }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Главная</Link>
        <Link to="/products" style={{ color: '#fff', textDecoration: 'none' }}>Товары</Link>
        <Link to="/stats" style={{ color: '#fff', textDecoration: 'none' }}>Статистика</Link>
        <Link to="/history" style={{ color: '#fff', textDecoration: 'none' }}>История</Link>
      </nav>
    </header>
  );
}