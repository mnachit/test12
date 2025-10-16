import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import { CommandesSlice as ordersSlice } from './slices/commandesSlice'
import { categories, StockSlice as stocksSlice } from './slices/stockSlice'
import { UserSlice } from './slices/userSlice'
import { daterange, line, orderCount } from './slices/dashboardSlice'
import connectedUser from './slices/connectedUser'

export const store = configureStore({
  reducer: {
    commandes: ordersSlice.reducer,
    stock: stocksSlice.reducer,
    categories : categories,
    users: UserSlice.reducer,
    linechart: line,
    orderCount: orderCount,
    daterange: daterange,
    connectedUser: connectedUser,
  },
})
export type RootState = ReturnType<typeof store.getState>
export const useAppDispatch: () => typeof store.dispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
