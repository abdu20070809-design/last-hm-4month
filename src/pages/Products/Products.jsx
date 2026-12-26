// Products.jsx
import { products } from '../../data/Products';
import ProductCard from '../../components/ProductCard/ProductCard';
import styles from './Products.module.css';

export default function Products() {
  return (
    <div className={styles.container}>
      <h1>Каталог товаров</h1>
      <div className={styles.grid}>
        {products.map((item) => (
          <ProductCard
            key={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}