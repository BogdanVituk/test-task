'use client'

import { User } from '@/types/usersType'
import { IWeatherState } from '@/types/weatherType'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'


export const fetchWeather = createAsyncThunk('weather/getWeather', async ({ lat, lon }: { lat: string, lon: string }) => {
  try {
    const { data } = await axios.get(`/api/weather?lat=${lat}&lon=${lon}`);
    return data;
  } catch (error) {
    console.log(error)
  }
})
const initialState: IWeatherState = {
  weather: null,
  loading: false
}

export const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
  },

  extraReducers(builder) {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false
        state.weather = action.payload
      })
      .addCase(fetchWeather.rejected, (state) => {
        state.loading = false
      })
  },
})


export default weatherSlice.reducer
