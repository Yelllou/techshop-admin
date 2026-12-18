import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    color: isActive ? '#ffd60a' : '#fff',
    textDecoration: 'none',
    fontWeight: isActive ? 700 : 400,
  });

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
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
          <NavLink to="/" end style={linkStyle}>Главная</NavLink>
          <NavLink to="/products" style={linkStyle}>Товары</NavLink>
          <NavLink to="/stats" style={linkStyle}>Статистика</NavLink>
          <NavLink to="/history" style={linkStyle}>История</NavLink>
        </nav>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
        <Outlet />
      </main>
    </div>
  );
}