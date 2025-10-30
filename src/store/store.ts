'use client'

import { configureStore } from '@reduxjs/toolkit'
import usersSlice from './usersSlice'
import weatherSlice from './weatherSlice'
import savedUsersSlice from './savedUserSlice'

export const store = configureStore({
  reducer: {
    users: usersSlice,
    weather: weatherSlice,
    savedUsers: savedUsersSlice
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
