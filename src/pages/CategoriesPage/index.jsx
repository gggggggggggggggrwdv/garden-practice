import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories } from '../../store/catalogSlice'
import CategoryList from '../../components/CategoryList'
import StatusMessage from '../../components/StatusMessage'
import styles from './CategoriesPage.module.css'

export default function CategoriesPage() {
  const dispatch = useDispatch()
  const { categories, categoriesStatus } = useSelector(state => state.catalog)
  return (
    <section className={`container page ${styles.page}`}>
      <h1>Categories</h1>
      {categoriesStatus === 'success' ? <CategoryList categories={categories} /> : <StatusMessage error={categoriesStatus === 'error'} retry={() => dispatch(fetchCategories())} />}
    </section>
  )
}
