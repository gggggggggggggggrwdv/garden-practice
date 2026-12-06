import styles from './StatusMessage.module.css'

export default function StatusMessage({ error, retry }) {
  return (
    <div className={styles.message} role={error ? 'alert' : 'status'}>
      {error ? 'Unable to load data. Check that the backend is running.' : 'Loading...'}
      {error && retry && <button className="green-button" onClick={retry}>Try again</button>}
    </div>
  )
}
