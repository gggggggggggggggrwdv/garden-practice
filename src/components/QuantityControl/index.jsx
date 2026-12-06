import styles from './QuantityControl.module.css'

export default function QuantityControl({ quantity, onChange }) {
  return (
    <div className={styles.quantity}>
      <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}>−</button>
      <output>{quantity}</output>
      <button type="button" aria-label="Increase quantity" disabled={quantity >= 99} onClick={() => onChange(quantity + 1)}>+</button>
    </div>
  )
}
