export interface IWeatherState {
    weather: Weather | null
    loading: boolean
}

export interface Weather {
  latitude: number
  longitude: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_weather_units: CurrentWeatherUnits
  current_weather: CurrentWeather
  daily_units: DailyUnits
  daily: Daily
}

interface CurrentWeatherUnits {
  time: string
  interval: string
  temperature: string
  windspeed: string
  winddirection: string
  is_day: string
  weathercode: string
}

interface CurrentWeather {
  time: string
  interval: number
  temperature: number
  windspeed: number
  winddirection: number
  is_day: number
  weathercode: number
}

interface DailyUnits {
  time: string
  temperature_2m_max: string
  temperature_2m_min: string
}

interface Daily {
  time: string[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
}
