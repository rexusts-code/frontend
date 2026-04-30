import { client } from './klien'

export interface CreateBooking {
  barber_id: number
  service_id: number
  booking_date: string
  booking_time: string
  notes?: string
}

export interface UpdateBooking {
  status?: string
  date?: string
  time?: string
  notes?: string
}

export function getBookings() {
  return client.get('/bookings')
}

export function getBooking(id: number) {
  return client.get(`/bookings/${id}`)
}

export function createBooking(data: CreateBooking) {
  return client.post('/bookings', data)
}

export function updateBooking(id: number, data: UpdateBooking) {
  return client.put(`/bookings/${id}`, data)
}

export function cancelBooking(id: number) {
  return client.post(`/bookings/${id}/cancel`)
}

export function deleteBooking(id: number) {
  return client.delete(`/bookings/${id}`)
}

// Admin only
export function updateBookingStatus(id: number, status: string) {
  return client.patch(`/bookings/${id}/status/${status}`)
}
export function getOccupiedSlots(barberId: number, date: string) {
  return client.get('/bookings/occupied-slots', { params: { barber_id: barberId, date } })
}
