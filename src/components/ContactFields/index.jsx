import styles from './ContactFields.module.css'

export default function ContactFields({ register, errors, light = false }) {
  return (
    <div className={`${styles.fields} ${light ? styles.light : ''}`}>
      <label><span className={styles.label}>Name</span><input aria-invalid={Boolean(errors.name)} placeholder="Name" autoComplete="name" {...register('name', { required: 'Enter your name', validate: value => value.trim().length >= 2 || 'Enter your name' })} /></label>
      {errors.name && <span className={styles.error} role="alert">{errors.name.message}</span>}
      <label><span className={styles.label}>Phone number</span><input type="tel" aria-invalid={Boolean(errors.phone)} placeholder="Phone number" autoComplete="tel" {...register('phone', { required: 'Enter a phone number', pattern: { value: /^\+?[\d\s().-]{7,20}$/, message: 'Enter a valid phone number' } })} /></label>
      {errors.phone && <span className={styles.error} role="alert">{errors.phone.message}</span>}
      <label><span className={styles.label}>Email</span><input type="email" aria-invalid={Boolean(errors.email)} placeholder="Email" autoComplete="email" {...register('email', { required: 'Enter your email', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} /></label>
      {errors.email && <span className={styles.error} role="alert">{errors.email.message}</span>}
    </div>
  )
}
