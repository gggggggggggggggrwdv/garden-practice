import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { currentPrice, money, sendData } from '../../api'
import ContactFields from '../ContactFields'
import styles from './CheckoutForm.module.css'

export default function CheckoutForm({ items, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const [error, setError] = useState('')
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + currentPrice(item.product) * item.quantity, 0)

  async function submit(data) {
    setError('')
    try {
      await sendData('/order/send', {
        ...data,
        products: JSON.stringify(items.map(item => ({ id: item.id, quantity: item.quantity }))),
        total: total.toFixed(2),
      })
      onSuccess()
    } catch {
      setError('Unable to place the order. Please try again.')
    }
  }
  return (
    <aside className={styles.details}>
      <h2>Order details</h2>
      <p className={styles.count}>{count} {count === 1 ? 'item' : 'items'}</p>
      <div className={styles.total}><span>Total</span><strong>{money(total)}</strong></div>
      <form onSubmit={handleSubmit(submit)} noValidate>
        <ContactFields register={register} errors={errors} />
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button className="green-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Order'}</button>
      </form>
    </aside>
  )
}
