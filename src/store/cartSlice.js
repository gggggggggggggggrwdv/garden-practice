import { createSlice } from '@reduxjs/toolkit'

let items = []
try {
  const saved = JSON.parse(localStorage.getItem('garden-cart') || '[]')
  if (Array.isArray(saved)) items = saved.filter(item => item && Number.isInteger(item.id) && Number.isInteger(item.quantity) && item.quantity > 0)
} catch {
  items = []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items },
  reducers: {
    addItem(state, action) {
      const { id, quantity = 1 } = action.payload
      const item = state.items.find(item => item.id === id)
      if (item) item.quantity = Math.min(99, item.quantity + quantity)
      else state.items.push({ id, quantity: Math.min(99, quantity) })
    },
    changeQuantity(state, action) {
      const item = state.items.find(item => item.id === action.payload.id)
      if (item) item.quantity = Math.min(99, Math.max(1, action.payload.quantity))
    },
    removeItem(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload)
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addItem, changeQuantity, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer
