import { Link } from 'react-router-dom'
import { imageUrl } from '../../api'
import styles from './CategoryCard.module.css'

export default function CategoryCard({ category }) {
  return (
    <Link to={`/categories/${category.id}`} className={styles.card}>
      <img src={imageUrl(category.image)} alt={category.title} />
      <span>{category.title}</span>
    </Link>
  )
}
