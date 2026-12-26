import styles from './ProductCard.module.css';

export default function ProductCard({ title, price, image }) {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} className={styles.image} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.price}>{price} сом</p>
    </div>
  );
}