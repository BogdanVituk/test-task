'use client'

import { User, IUsersState } from '@/types/usersType'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'


export const fetchUsers = createAsyncThunk<User[], void, { state: { users: IUsersState } }>('usersSlice/getUsers', async (_, { getState }) => {
  try {
    const page = getState().users.page
    const { data } = await axios.get(`/api/users?page=${page}`);
    return data.results;
  } catch (error) {
    console.log(error)
  }
})


const initialState: IUsersState = {
  users: [],
  selectedUser: null,
  loading: false,
  page: 1,
}

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    selectedUser(state, action) {
      state.selectedUser = action.payload
    }, 
      clearUsers(state) {
      state.users = []
      state.page = 1
    }
  },

  extraReducers(builder) {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = [...state.users, ...action.payload]
        state.page += 1;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false
      })


  },
})

export const { selectedUser, clearUsers } = usersSlice.actions
export default usersSlice.reducer
