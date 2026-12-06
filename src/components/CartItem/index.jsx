import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { changeQuantity, removeItem } from '../../store/cartSlice'
import { imageUrl, currentPrice, hasDiscount, money } from '../../api'
import QuantityControl from '../QuantityControl'
import styles from './CartItem.module.css'

export default function CartItem({ item, product }) {
  const dispatch = useDispatch()
  return (
    <article className={styles.item}>
      <Link to={`/products/${product.id}`} className={styles.picture}><img src={imageUrl(product.image)} alt={product.title} /></Link>
      <div className={styles.info}>
        <div className={styles.top}>
          <Link to={`/products/${product.id}`}>{product.title}</Link>
          <button type="button" className={styles.remove} aria-label={`Remove ${product.title}`} onClick={() => dispatch(removeItem(product.id))}>×</button>
        </div>
        <div className={styles.bottom}>
          <QuantityControl quantity={item.quantity} onChange={quantity => dispatch(changeQuantity({ id: item.id, quantity }))} />
          <div className={styles.price}>
            <strong>{money(currentPrice(product) * item.quantity)}</strong>
            {hasDiscount(product) && <del>{money(product.price * item.quantity)}</del>}
          </div>
        </div>
      </div>
    </article>
  )
}
