import { useEffect, useRef } from 'react'
import styles from './SuccessDialog.module.css'

export default function SuccessDialog({ onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => { if (element.open) element.close() }
  }, [])
  return (
    <dialog ref={dialog} className={styles.dialog} onCancel={event => { event.preventDefault(); onClose() }} aria-labelledby="order-success-title">
      <button type="button" aria-label="Close dialog" onClick={onClose}>×</button>
      <h2 id="order-success-title">Congratulations!</h2>
      <p>Your order has been successfully placed on the website.</p>
      <p>A manager will contact you shortly to confirm your order.</p>
    </dialog>
  )
}
