import CategoryCard from '../CategoryCard'
import styles from './CategoryList.module.css'

export default function CategoryList({ categories, featured = false }) {
  return <div className={`${styles.grid} ${featured ? styles.featured : ''}`}>{categories.map(category => <CategoryCard key={category.id} category={category} />)}</div>
}
