import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../../store/cartSlice'
import { imageUrl, currentPrice, hasDiscount } from '../../api'
import Price from '../Price'
import QuantityControl from '../QuantityControl'
import styles from './ProductDetails.module.css'

export default function ProductDetails({ product }) {
  const dispatch = useDispatch()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const discount = Math.round((1 - currentPrice(product) / product.price) * 100)

  function add() {
    dispatch(addItem({ id: product.id, quantity }))
    setAdded(true)
  }
  return (
    <div className={styles.detail}>
      <div className={styles.picture}><img src={imageUrl(product.image)} alt={product.title} /></div>
      <div className={styles.info}>
        <h1>{product.title}</h1>
        <div className={styles.prices}><Price product={product} large />{hasDiscount(product) && <span>-{discount}%</span>}</div>
        <div className={styles.actions}>
          <QuantityControl quantity={quantity} onChange={value => { setQuantity(value); setAdded(false) }} />
          <button className="green-button" onClick={add}>{added ? 'Added to cart' : 'Add to cart'}</button>
        </div>
        <div className={styles.description}>
          <h2>Description</h2>
          <p className={!expanded && product.description?.length > 350 ? styles.clamped : ''}>{product.description || 'No description available.'}</p>
          {product.description?.length > 350 && <button className={styles.more} onClick={() => setExpanded(!expanded)}>{expanded ? 'Read less' : 'Read more'}</button>}
        </div>
      </div>
    </div>
  )
}
