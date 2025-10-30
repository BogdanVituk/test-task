
export interface IUsersState {
  users: User[]
  selectedUser: User | null
  loading: boolean
  page: number
}

export interface User {
  gender: string
  name: Name
  location: Location
  email: string
  picture: Picture
}

interface Name {
  title?: string
  first: string
  last: string
}

interface Location {
  street?: Street
  city: string
  state?: string
  country: string
  postcode?: number
  coordinates: Coordinates
  timezone?: Timezone
}

interface Street {
  number: number
  name: string
}

interface Coordinates {
  latitude: string
  longitude: string
}

interface Timezone {
  offset: string
  description: string
}

interface Picture {
  large: string
  medium?: string
  thumbnail?: string
}
