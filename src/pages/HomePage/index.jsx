import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories, fetchProducts } from '../../store/catalogSlice'
import { hasDiscount } from '../../api'
import SectionTitle from '../../components/SectionTitle'
import CategoryList from '../../components/CategoryList'
import ProductList from '../../components/ProductList'
import CouponForm from '../../components/CouponForm'
import StatusMessage from '../../components/StatusMessage'
import styles from './HomePage.module.css'

export default function HomePage() {
  const dispatch = useDispatch()
  const { categories, products, categoriesStatus, productsStatus } = useSelector(state => state.catalog)
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1>Amazing Discounts<br />on Garden Products!</h1>
          <Link className="green-button" to="/sales">Check out</Link>
        </div>
      </section>
      <div className={`container ${styles.content}`}>
        <section>
          <SectionTitle title="Categories" link="/categories" label="All categories" />
          {categoriesStatus === 'success' ? <CategoryList categories={categories.slice(0, 4)} featured /> : <StatusMessage error={categoriesStatus === 'error'} retry={() => dispatch(fetchCategories())} />}
        </section>
        <CouponForm />
        <section>
          <SectionTitle title="Sale" link="/sales" label="All sales" />
          {productsStatus === 'success' ? <ProductList products={products.filter(hasDiscount).slice(0, 4)} /> : <StatusMessage error={productsStatus === 'error'} retry={() => dispatch(fetchProducts())} />}
        </section>
      </div>
    </>
  )
}
