import { Link } from 'react-router-dom'
import styles from './SectionTitle.module.css'

export default function SectionTitle({ title, link, label, pageTitle = false }) {
  return (
    <div className={styles.heading}>
      {pageTitle ? <h1>{title}</h1> : <h2>{title}</h2>}
      {link && <><span className={styles.line} /><Link to={link}>{label}</Link></>}
    </div>
  )
}
