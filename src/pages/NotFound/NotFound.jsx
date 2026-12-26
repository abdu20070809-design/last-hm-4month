import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '50px 20px' }}>
      <h1>404 — Страница не найдена</h1>
      <p>К сожалению, такой страницы не существует.</p>
      <Link to="/">Вернуться на главную</Link>
    </div>
  );
}