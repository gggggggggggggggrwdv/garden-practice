import { currentPrice, hasDiscount, money } from '../../api'
import styles from './Price.module.css'

export default function Price({ product, large = false }) {
  return (
    <div className={`${styles.price} ${large ? styles.large : ''}`}>
      <strong>{money(currentPrice(product))}</strong>
      {hasDiscount(product) && <del>{money(product.price)}</del>}
    </div>
  )
}
