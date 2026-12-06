export const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3333').replace(/\/$/, '')

export function imageUrl(path) {
  return apiUrl + path
}

export async function getData(path) {
  const response = await fetch(apiUrl + path)
  if (!response.ok) throw new Error('Unable to load data')
  const data = await response.json()
  if (data.status === 'ERR') throw new Error(data.message)
  return data
}

export async function sendData(path, data) {
  const response = await fetch(apiUrl + path, {
    method: 'POST',
    body: new URLSearchParams(data),
  })
  if (!response.ok) throw new Error('Unable to send request')
  const result = await response.json()
  if (result.status !== 'OK') throw new Error('Unable to send request')
  return result
}

export function currentPrice(product) {
  return product.discont_price > 0 && product.discont_price < product.price ? product.discont_price : product.price
}

export function hasDiscount(product) {
  return currentPrice(product) < product.price
}

export function money(value) {
  return '$' + Number(value).toLocaleString('en-US', { maximumFractionDigits: 2 })
}
