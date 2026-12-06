import ProductCard from '../ProductCard'
import styles from './ProductList.module.css'

export default function ProductList({ products }) {
  if (!products.length) return <p className={styles.empty}>No products found.</p>
  return <div className={styles.grid}>{products.map(product => <ProductCard key={product.id} product={product} />)}</div>
}
