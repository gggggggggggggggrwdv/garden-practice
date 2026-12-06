import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { sendData } from '../../api'
import ContactFields from '../ContactFields'
import coupon from '../../assets/coupon.png'
import styles from './CouponForm.module.css'

export default function CouponForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function submit(data) {
    setError('')
    try {
      await sendData('/sale/send', data)
      setSubmitted(true)
      reset()
    } catch {
      setError('Unable to request a discount. Please try again.')
    }
  }

  return (
    <section className={styles.banner}>
      <h2>5% off on the first order</h2>
      <div className={styles.content}>
        <img src={coupon} alt="Garden tools and potted plants" />
        <form onSubmit={handleSubmit(submit)} noValidate>
          <ContactFields register={register} errors={errors} light />
          {error && <p role="alert" className={styles.message}>{error}</p>}
          <button type="submit" className={styles.submit} disabled={isSubmitting || submitted}>{submitted ? 'Request Submitted' : isSubmitting ? 'Sending...' : 'Get a discount'}</button>
          {submitted && <p role="status" className={styles.message}>Your request has been sent.</p>}
        </form>
      </div>
    </section>
  )
}
