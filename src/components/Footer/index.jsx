import styles from './Footer.module.css'

export default function Footer() {
  const address = 'Dubininskaya Ulitsa, 96, Moscow, Russia, 115093'
  const mapUrl = 'https://maps.google.com/maps?q=' + encodeURIComponent(address)
  return (
    <footer className={`container ${styles.footer}`}>
      <h2>Contact</h2>
      <div className={styles.grid}>
        <div className={styles.info}><span>Phone</span><a href="tel:+74993506604">+7 (499) 350-66-04</a></div>
        <div className={styles.info}><span>Socials</span><div className={styles.socials}>
          <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer"><svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="4" y="4" width="32" height="32" rx="9" stroke="currentColor" strokeWidth="3"/><circle cx="20" cy="20" r="7" stroke="currentColor" strokeWidth="3"/><circle cx="29" cy="11" r="2" fill="currentColor"/></svg></a>
          <a href="https://wa.me/74993506604" aria-label="WhatsApp" target="_blank" rel="noreferrer"><svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M8 31 5 37l8-2a17 17 0 1 0-5-4Z" fill="currentColor"/><path d="m13 13 3-2 4 5-2 2c1 3 3 5 6 6l2-2 5 3-2 4c-9 1-17-7-16-16Z" fill="white"/></svg></a>
        </div></div>
        <div className={styles.info}><span>Address</span><a href={mapUrl} target="_blank" rel="noreferrer">{address}</a></div>
        <div className={styles.info}><span>Working Hours</span><strong>24 hours a day</strong></div>
      </div>
      <iframe className={styles.map} src={mapUrl + '&output=embed'} title="Location of Garden Products store" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </footer>
  )
}
