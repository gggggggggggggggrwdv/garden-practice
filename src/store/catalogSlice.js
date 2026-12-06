import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getData } from '../api'

export const fetchCategories = createAsyncThunk('catalog/categories', () => getData('/categories/all'))
export const fetchProducts = createAsyncThunk('catalog/products', () => getData('/products/all'))

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: {
    categories: [], products: [],
    categoriesStatus: 'idle', productsStatus: 'idle',
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCategories.pending, state => { state.categoriesStatus = 'loading' })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload
        state.categoriesStatus = 'success'
      })
      .addCase(fetchCategories.rejected, state => { state.categoriesStatus = 'error' })
      .addCase(fetchProducts.pending, state => { state.productsStatus = 'loading' })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products = action.payload
        state.productsStatus = 'success'
      })
      .addCase(fetchProducts.rejected, state => { state.productsStatus = 'error' })
  },
})

export default catalogSlice.reducer
