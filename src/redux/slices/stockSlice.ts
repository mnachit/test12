import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getAxiosGet } from '../apis'

export interface StockArticles {
  id: number
  code: string
  codeIso: string
  title: string
  type: string
  publishedOn: string
  edition: string
  previewScale: string
  urlPreview: string
  unitPrice: number
  currency: string
  averageLatitude: string
  sudOuestLatSud: string
  sudOuestLongOuest: string
  nordEstLatSud: string
  nordEstLongOuest: string
  categoryProduct: number
  categoryProductLabel: number
  quantity: number
  label: string
  action?: () => React.ReactElement
}
export interface Stock {
  content: StockArticles[]
  pageable: {
    sort: {
      empty: boolean
      sorted: boolean
      unsorted: boolean
    }
    offset: number
    pageSize: number
    pageNumber: number
    paged: boolean
    unpaged: boolean
  }
  last: boolean
  totalElements: number
  totalPages: number
  size: number
  number: number
  sort: {
    empty: boolean
    sorted: boolean
    unsorted: boolean
  }
  first: boolean
  numberOfElements: number
  empty: boolean
}

export interface StockState {
  data: Stock
  loading: boolean
  error: string | null
}

const initialState: StockState = {
  data: {
    content: [],
    pageable: {
      sort: {
        empty: true,
        sorted: false,
        unsorted: true,
      },
      offset: 0,
      pageSize: 10,
      pageNumber: 0,
      paged: true,
      unpaged: false,
    },
    last: true,
    totalElements: 0,
    totalPages: 0,
    size: 0,
    number: 0,
    sort: {
      empty: true,
      sorted: false,
      unsorted: true,
    },
    first: true,
    numberOfElements: 0,
    empty: false,
  },
  loading: false,
  error: null,
}
interface FetchStockParams {
  query: string;
  category: string;
  type: string;
  page: number;
  size: number;
}
export const fetchStock = createAsyncThunk('stock/fetch', async ({ query, category, type, page, size}: FetchStockParams) => {
  try {
    const response = await getAxiosGet(`refProducts/quantity?query=${query}&label=${category}&type=${type}&page=${page}&size=${size}`)
    return response.data;
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
})

export const fetchCategory = createAsyncThunk('category/fetch', async () => {
  try {
    const response = await getAxiosGet(`refCategoryProducts`)
    // const data = [];
    response.data.forEach(element => {
      element["value"] = element.id
    });
    return response.data;
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
})

export const StockSlice = createSlice({
  name: 'stock',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchStock.pending, (state) => {
      state.loading = true
      state.error = null // Reset error state
    })

    builder.addCase(fetchStock.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.data = action.payload
    })

    builder.addCase(fetchStock.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message // Store the error message
    })
  },
})


export const CategorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchCategory.pending, (state) => {
      state.loading = true
      state.error = null // Reset error state
    })

    builder.addCase(fetchCategory.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.data = action.payload
    })

    builder.addCase(fetchCategory.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message // Store the error message
    })
  },
})

export default StockSlice.reducer
export const categories = CategorySlice.reducer


