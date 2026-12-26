import { Link } from 'react-router';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>TechStore</Link>
      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>Главная</Link>
        <Link to="/products" className={styles.link}>Каталог</Link>
        <Link to="/about" className={styles.link}>О нас</Link>
        <Link to="/contact" className={styles.link}>Контакты</Link>
      </nav>
    </header>
  );
}