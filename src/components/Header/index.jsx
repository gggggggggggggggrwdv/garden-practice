import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import styles from './Header.module.css'

export default function Header() {
  const count = useSelector(state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0))
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" aria-label="Garden Products main page"><img src="/favicon.svg" alt="" className={styles.logo} /></Link>
        <nav className={styles.navigation}>
          <NavLink to="/">Main Page</NavLink>
          <NavLink to="/categories">Categories</NavLink>
          <NavLink to="/products">All products</NavLink>
          <NavLink to="/sales">All sales</NavLink>
        </nav>
        <Link to="/cart" className={styles.cart} aria-label={`Shopping cart, ${count} items`}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M8 16h32l4 28H4l4-28Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
            <path d="M17 20V10a7 7 0 0 1 14 0v10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          {count > 0 && <span>{count}</span>}
        </Link>
      </div>
    </header>
  )
}
