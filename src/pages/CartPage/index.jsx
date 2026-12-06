import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../../store/cartSlice'
import { fetchProducts } from '../../store/catalogSlice'
import SectionTitle from '../../components/SectionTitle'
import CartItem from '../../components/CartItem'
import CheckoutForm from '../../components/CheckoutForm'
import SuccessDialog from '../../components/SuccessDialog'
import StatusMessage from '../../components/StatusMessage'
import styles from './CartPage.module.css'

export default function CartPage() {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart.items)
  const { products, productsStatus } = useSelector(state => state.catalog)
  const [orderedItems, setOrderedItems] = useState(null)
  const items = orderedItems || cart.map(item => ({ ...item, product: products.find(product => product.id === item.id) })).filter(item => item.product)

  function finishOrder() {
    setOrderedItems(items)
    dispatch(clearCart())
  }
  return (
    <section className={`container page ${styles.page}`}>
      <SectionTitle title="Shopping cart" link="/" label="Back to the store" pageTitle />
      {cart.length && productsStatus !== 'success' ? <StatusMessage error={productsStatus === 'error'} retry={() => dispatch(fetchProducts())} /> :
        !items.length ? <div className={styles.empty}>
          <p>Looks like you have no items in your basket currently.</p>
          <Link to="/products" className="green-button">Continue Shopping</Link>
        </div> : <div className={styles.layout}>
          <div className={styles.items}>{items.map(item => <CartItem key={item.id} item={item} product={item.product} />)}</div>
          <CheckoutForm items={items} onSuccess={finishOrder} />
        </div>}
      {orderedItems && <SuccessDialog onClose={() => setOrderedItems(null)} />}
    </section>
  )
}
