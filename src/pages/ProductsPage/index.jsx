import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, fetchCategories } from '../../store/catalogSlice'
import { currentPrice, hasDiscount } from '../../api'
import Filters from '../../components/Filters'
import ProductList from '../../components/ProductList'
import StatusMessage from '../../components/StatusMessage'
import styles from './ProductsPage.module.css'

export default function ProductsPage({ mode }) {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { products, categories, categoriesStatus, productsStatus } = useSelector(state => state.catalog)
  const [filter, setFilter] = useState({ min: '', max: '', discount: false, sort: 'default' })
  const category = categories.find(item => item.id === Number(id))
  const isCategory = mode === 'category'
  const isSales = mode === 'sales'
  const title = isCategory ? category?.title || 'Category' : isSales ? 'Discounted items' : 'All products'

  function selectProducts() {
    let result = products.filter(product => !isCategory || product.categoryId === Number(id))
    result = result.filter(product => {
      const price = currentPrice(product)
      return (!(isSales || filter.discount) || hasDiscount(product)) &&
        (filter.min === '' || price >= Number(filter.min)) &&
        (filter.max === '' || price <= Number(filter.max))
    })
    if (filter.sort === 'low') result.sort((a, b) => currentPrice(a) - currentPrice(b))
    if (filter.sort === 'high') result.sort((a, b) => currentPrice(b) - currentPrice(a))
    if (filter.sort === 'newest') result.sort((a, b) => b.id - a.id)
    return result
  }

  const error = productsStatus === 'error' || (isCategory && categoriesStatus === 'error')
  const ready = productsStatus === 'success' && (!isCategory || categoriesStatus === 'success')
  return (
    <section className={`container page ${styles.page}`}>
      <h1>{title}</h1>
      {ready && isCategory && !category ? <p className={styles.empty}>Category not found.</p> :
        ready ? <>
          <Filters filter={filter} onChange={setFilter} onlySales={isSales} />
          <ProductList products={selectProducts()} />
        </> : <StatusMessage error={error} retry={() => { dispatch(fetchProducts()); if (isCategory) dispatch(fetchCategories()) }} />}
    </section>
  )
}
