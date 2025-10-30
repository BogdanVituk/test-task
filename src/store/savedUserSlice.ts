'use client'

import { User } from '@/types/usersType'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'



export const fetchSavedUsers = createAsyncThunk<User[]>('savedUsersSlice/getSavedUsers', async () => {
    try {
      const { data } = await axios.get('/api/saved-users');
      return data;
    } catch (error) {
      console.log(error)
    }
})

export const createSavedUsers = createAsyncThunk<User, User>('savedUsersSlice/crateSavedUser', async (body) => {
  try {
    const { data } = await axios.post('/api/saved-users', body);
    return data;
  } catch (error) {
    console.log(error)
  }
})

interface ISavedUsersState {
  users: User[]
  loading: boolean
}

const initialState: ISavedUsersState = {
  users: [],
  loading: false
}


export const savedUsersSlice = createSlice({
  name: 'savedUsersSlice',
  initialState,
  reducers: {
  },
  extraReducers(builder) {
    builder
      .addCase(fetchSavedUsers.pending, (state, action) => {
        state.loading = true
      })
      .addCase(fetchSavedUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload
      })
      .addCase(fetchSavedUsers.rejected, (state, action) => {
        state.loading = false
      })
  },


})

export default savedUsersSlice.reducer
