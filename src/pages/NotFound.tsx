import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>Страница не найдена</h1>
      <p>Такой страницы нет или она была перемещена.</p>
      <Link to="/">Вернуться на главную</Link>
    </div>
  );
}