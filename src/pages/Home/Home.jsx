// Home.jsx
import { Link } from 'react-router';
import styles from './Home.module.css';

export default function Home() {
  return (
    <section className={styles.banner}>
      <h1>Добро пожаловать в TechStore!</h1>
      <p>Лучшая электроника и аксессуары по выгодным ценам.</p>
      <Link to="/products" className={styles.button}>Перейти в каталог</Link>
    </section>
  );
}