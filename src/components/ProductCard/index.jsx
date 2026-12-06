import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addItem } from '../../store/cartSlice'
import { imageUrl, currentPrice, hasDiscount } from '../../api'
import Price from '../Price'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const discount = Math.round((1 - currentPrice(product) / product.price) * 100)
  function add() {
    dispatch(addItem({ id: product.id }))
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }
  return (
    <article className={styles.card}>
      <div className={styles.picture}>
        <Link to={`/products/${product.id}`}><img src={imageUrl(product.image)} alt={product.title} loading="lazy" /></Link>
        {hasDiscount(product) && <span className={styles.discount}>-{discount}%</span>}
        <button className={`green-button ${styles.add} ${added ? styles.added : ''}`} onClick={add}>{added ? 'Added' : 'Add to cart'}</button>
      </div>
      <div className={styles.info}>
        <Link className={styles.name} to={`/products/${product.id}`} title={product.title}>{product.title}</Link>
        <Price product={product} />
      </div>
    </article>
  )
}
