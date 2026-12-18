import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import ProductForm from './pages/ProductForm';
import Stats from './pages/Stats';
import History from './pages/History';

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 12, display: 'flex', gap: 16, borderBottom: '1px solid #ccc' }}>
        <Link to="/">Dashboard</Link>
        <Link to="/products">Товары</Link>
        <Link to="/stats">Статистика</Link>
        <Link to="/history">История</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/new" element={<ProductForm />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/products/:id/edit" element={<ProductForm />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  );
}