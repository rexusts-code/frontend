import type { User } from './pengguna'
import type { Barber } from './tukangCukur'
import type { Service } from './layanan'
import type { Payment } from './pembayaran'

export interface Booking {
  booking_code: any
  final_price: any
  id: number
  user_id: number
  barber_id: number
  service_id: number
  date: string
  time: string
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  cancel_reason?: string
  notes?: string
  total_amount: number
  discount_amount: number
  final_amount: number
  user?: User
  barber?: Barber
  service?: Service
  payment?: Payment
  booking_date?: string
  start_time?: string
  end_time?: string
  price?: number
  rating?: number
  service_name?: string
  customer_name?: string
  barber_name?: string
  created_at: string
  updated_at: string
  histories?: BookingHistory[]
}

export interface BookingHistory {
  id: number
  booking_id: number
  user_id?: number
  action: string
  old_status?: string
  new_status?: string
  reason?: string
  created_at: string
}

export interface CreateBookingRequest {
  barber_id: number
  service_id: number
  date: string
  time: string
  notes?: string
}

export interface UpdateBookingRequest {
  status?: string
  date?: string
  time?: string
  notes?: string
}

export interface BookingFilters {
  page?: number
  limit?: number
  status?: string
  date_from?: string
  date_to?: string
  barber_id?: number
  user_id?: number
}
