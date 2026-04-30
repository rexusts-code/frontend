import { client } from './klien'

export interface CreateBarber {
  name: string
  email: string
  nickname: string
  bio?: string
  experience_years?: number
}

export interface UpdateBarber {
  nickname?: string
  bio?: string
  experience_years?: number
  is_available?: boolean
}

export interface CreateReview {
  rating: number
  comment: string
}

export function getBarbers() {
  return client.get('/barbers')
}

export function getBarber(id: number) {
  return client.get(`/barbers/${id}`)
}

export function createBarber(data: CreateBarber) {
  return client.post('/barbers', data)
}

export function updateBarber(id: number, data: UpdateBarber) {
  return client.put(`/barbers/${id}`, data)
}

export function deleteBarber(id: number) {
  return client.delete(`/barbers/${id}`)
}

export function getBarberSchedule(barberId: number) {
  return client.get(`/barbers/${barberId}/schedule`)
}

export function getBarberReviews(barberId: number) {
  return client.get(`/barbers/${barberId}/reviews`)
}

export function createReview(barberId: number, data: CreateReview) {
  return client.post(`/barbers/${barberId}/reviews`, data)
}

export function getMyReviews() {
  return client.get('/barbers/my-reviews')
}

// Admin endpoints
export function getAdminBarbers() {
  return client.get('/admin/barbers')
}

export function adminCreateBarber(data: CreateBarber) {
  return client.post('/admin/barbers', data)
}

export function adminUpdateBarber(id: number, data: UpdateBarber) {
  return client.put(`/admin/barbers/${id}`, data)
}

export function adminDeleteBarber(id: number) {
  return client.delete(`/admin/barbers/${id}`)
}

export function updateBarberSchedule(barberId: number | string, schedules: any[]) {
  return client.post(`/barbers/${barberId}/schedule`, { schedules })
}

export function getBarberEarnings() {
  return client.get('/barber/earnings')
}

export function getBarberPortfolio(barberId: number | string) {
  return client.get(`/barbers/${barberId}/portfolio`)
}

export function addPortfolio(barberId: number | string, data: { image: string; description?: string }) {
  return client.post(`/barbers/${barberId}/portfolio`, data)
}

export function deletePortfolio(id: number) {
  return client.delete(`/barbers/portfolio/${id}`)
}
