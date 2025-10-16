import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import Router from 'next/router'
import { getAxiosGet } from '../apis'

export interface LineChart {
  // yaer: number
  name: string
  value: number
}
export interface DateRange {
  firstOrderYear: number
  currentYear: number
}
export interface orderStatutCount {
  orderStatusCounts: {
    UNTREATED: number
    BEING_PROCESSED: number
    READY: number
    SHIPPED: number
  }
  productTypePercentage: {
    name: string
    value: number
  }[]
  mostSoldProducts: {
    id: number
    code: string
    codeIso: string
    title: string
    type: string
    publishedOn: number
    edition: string
    previewScale: string
  }[]
}



export interface LineChartState {
  dataLineChart: LineChart[]
  loading: boolean
  error: string | null
}
export interface DateRangeState {
  dataDateRange: DateRange
  daterangeLoading: boolean
  daterangeError: string | null
}

export interface orderStatutCountState {
  dataOrderChart: orderStatutCount
  orderLoading: boolean
  orderError: string | null
}



const initialLineChartState: LineChartState = {
  dataLineChart: [],
  loading: false,
  error: null,
}

const initialDateRangeState: DateRangeState = {
  dataDateRange: {
    firstOrderYear: 0,
    currentYear: 0,

  },
  daterangeLoading: false,
  daterangeError: null,
}

const initialorderStatusCountState: orderStatutCountState = {
  dataOrderChart: {
    orderStatusCounts: {
      UNTREATED: 0,
      BEING_PROCESSED: 0,
      READY: 0,
      SHIPPED: 0

    },
    productTypePercentage: [{
      name: null,
      value: 0
    },
    ],
    mostSoldProducts: [{
      id: 0,
      code: null,
      codeIso: null,
      title: null,
      type: null,
      publishedOn: 0,
      edition: null,
      previewScale: null
    }
    ],
  },
  orderLoading: false,
  orderError: null,
}


//{ month, year }: { month: string, year: string }
export const fetchLineChart = createAsyncThunk('linechart/fetch', async ({ month, year }: { month: string, year: string }) => {



  try {

    const response = await getAxiosGet(`orders/count-sells?year=${year}&month=${month}`)

    console.log("date and year", response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }

  //   throw new Error('Invalid')
})


export const fetchDateRange = createAsyncThunk('daterange/fetch', async () => {

  try {
    const response = await getAxiosGet('orders/date-range')

    return response.data;
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }

})


export const fetchOrderChart = createAsyncThunk('order/fetch', async ({ date }: { date: string }) => {
  console.log('date', date);

  try {
    const token: {
      token: {
        accessToken: string
      }
      roles: string
    } = JSON.parse(localStorage.getItem('authentication'))


      // Redirect to login if not authenticated
      if (token === null) {
        Router.push('/auth/login')
        return
      }

    const response = await getAxiosGet(`orders/order-status-counts?timeFilter=${date}`)
    return response.data; // Returning the fetched data
  } catch (error) {
    console.error('Error:', error.response.data ? error.response.data : error.message);
    throw error; // Re-throwing the error to be handled by the caller
  }
})




export const LineChartSlice = createSlice({
  name: 'linechart',
  initialState: initialLineChartState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchLineChart.pending, (state) => {
      state.loading = true
      state.error = null // Reset error state
    })

    builder.addCase(fetchLineChart.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.dataLineChart = action.payload
    })

    builder.addCase(fetchLineChart.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message // Store the error message
    })
  },
})

export const DateRangeSlice = createSlice({
  name: 'daterange',
  initialState: initialDateRangeState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchDateRange.pending, (state) => {
      state.daterangeLoading = true
      state.daterangeError = null // Reset error state
    })

    builder.addCase(fetchDateRange.fulfilled, (state, action) => {
      state.daterangeLoading = false
      state.daterangeError = null
      state.dataDateRange = action.payload
    })

    builder.addCase(fetchDateRange.rejected, (state, action) => {
      state.daterangeLoading = false
      state.daterangeError = action.error.message // Store the error message
    })
  },
})

export const orderStatusCountSlice = createSlice({
  name: 'orderchart',
  initialState: initialorderStatusCountState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchOrderChart.pending, (state) => {
      state.orderLoading = true
      state.orderError = null // Reset error state
    })

    builder.addCase(fetchOrderChart.fulfilled, (state, action) => {
      state.orderLoading = false
      state.orderError = null
      state.dataOrderChart = action.payload
    })

    builder.addCase(fetchOrderChart.rejected, (state, action) => {
      state.orderLoading = false
      state.orderError = action.error.message // Store the error message
    })
  },
})

export const line = LineChartSlice.reducer;
export const orderCount = orderStatusCountSlice.reducer;
export const daterange = DateRangeSlice.reducer;

