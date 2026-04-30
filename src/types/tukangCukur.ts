import type { User } from './pengguna'

export interface Barber {
  id: number
  name: string
  phone: string
  specialty: string
  experience: number
  bio?: string
  image?: string
  is_available: boolean
  rating: number
  review_count: number
  portfolio?: Portfolio[]
  schedule?: Schedule[]
  nickname?: string
  total_cuts?: number
  commission?: number
  user?: { name: string; email: string }
  created_at: string
  updated_at: string
}

export interface Portfolio {
  id: number
  barber_id: number
  image: string
  description?: string
  created_at: string
}

export interface Schedule {
  id: number
  barber_id: number
  day_of_week: number
  start_time: string
  end_time: string
  is_off: boolean
}

export interface Review {
  id: number
  barber_id: number
  user_id: number
  rating: number
  comment?: string
  user?: User
  booking?: { service?: { name: string } }
  created_at: string
}

export interface CreateBarberRequest {
  name: string
  phone: string
  specialty: string
  experience: number
  bio?: string
  image?: string
}

export interface CreateReviewRequest {
  rating: number
  comment?: string
}
