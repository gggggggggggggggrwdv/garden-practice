import styles from './Filters.module.css'

export default function Filters({ filter, onChange, onlySales }) {
  function change(event) {
    const { name, value, checked, type } = event.target
    onChange({ ...filter, [name]: type === 'checkbox' ? checked : value })
  }
  return (
    <div className={styles.filters}>
      <div className={styles.group}>
        <span>Price</span>
        <input type="number" min="0" placeholder="from" aria-label="Minimum price" name="min" value={filter.min} onChange={change} />
        <input type="number" min="0" placeholder="to" aria-label="Maximum price" name="max" value={filter.max} onChange={change} />
      </div>
      {!onlySales && <label className={styles.group}>Discounted items <input type="checkbox" name="discount" checked={filter.discount} onChange={change} /></label>}
      <label className={styles.group}>Sorted
        <select name="sort" value={filter.sort} onChange={change}>
          <option value="default">by default</option>
          <option value="newest">newest</option>
          <option value="high">price: high-low</option>
          <option value="low">price: low-high</option>
        </select>
      </label>
    </div>
  )
}
