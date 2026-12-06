import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../store/catalogSlice'
import ProductDetails from '../../components/ProductDetails'
import StatusMessage from '../../components/StatusMessage'
import styles from './ProductPage.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { products, productsStatus } = useSelector(state => state.catalog)
  const product = products.find(item => item.id === Number(id))
  return (
    <section className="container page">
      {productsStatus !== 'success' ? <StatusMessage error={productsStatus === 'error'} retry={() => dispatch(fetchProducts())} /> :
        product ? <ProductDetails key={product.id} product={product} /> :
          <><h1>Product not found</h1><p className={styles.notFound}><Link to="/products">Back to products</Link></p></>}
    </section>
  )
}
