import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const BASE_URL = 'https://fakestoreapi.com'

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  const res = await axios.get(`${BASE_URL}/products`)
  return res.data
})

export const fetchProductById = createAsyncThunk('products/fetchById', async (id) => {
  const res = await axios.get(`${BASE_URL}/products/${id}`)
  return res.data
})

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    selected: null,
    status: 'idle',
    error: null,
    filter: {
      category: 'all',
      search: '',
    },
  },
  reducers: {
    setCategoryFilter(state, action) {
      state.filter.category = action.payload
    },
    setSearchFilter(state, action) {
      state.filter.search = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(fetchProductById.pending, (state) => {
        state.status = 'loading'
        state.error = null
        state.selected = null
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.selected = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const { setCategoryFilter, setSearchFilter } = productsSlice.actions

export default productsSlice.reducer
