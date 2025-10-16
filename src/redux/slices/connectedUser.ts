import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import {  getAxiosGet } from '../apis'

export const fetchConnectedUser = createAsyncThunk('user/fetch', async () => {
  try {

    // if (token?.object?.token?.accessToken) {
    const response = await getAxiosGet('rbac/check/user')
    return response.data
    // }
  } catch (error) {
    console.log('error connected user ====>', error)
    return error.message
  }
})

export const ConnectedUserSlice = createSlice({
  name: 'connecteduser',
  initialState: {
    loading: false,
    error: '',
    data: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchConnectedUser.pending, (state) => {
      state.loading = true
      state.error = null // Reset error state
    })

    builder.addCase(fetchConnectedUser.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.data = action.payload
    })

    builder.addCase(fetchConnectedUser.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message // Store the error message
    })
  },
})

export default ConnectedUserSlice.reducer
