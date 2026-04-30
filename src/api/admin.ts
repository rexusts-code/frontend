import { client } from './klien'

export interface UserFilters {
  page?: number
  search?: string
  status?: string
}

export interface BookingFilters {
  page?: number
  status?: string
  date_from?: string
  date_to?: string
}

export function getDashboard() {
  return client.get('/admin/dashboard')
}

export function getUsers(filters?: UserFilters) {
  return client.get('/admin/users', { params: filters })
}

export function getUser(id: number) {
  return client.get(`/admin/users/${id}`)
}

export function createUser(data: Record<string, unknown>) {
  return client.post('/admin/users', data)
}

export function updateUser(id: number, data: Partial<Record<string, unknown>>) {
  return client.put(`/admin/users/${id}`, data)
}

export function deleteUser(id: number) {
  return client.delete(`/admin/users/${id}`)
}

export function blockUser(id: number) {
  return client.post(`/admin/users/${id}/block`)
}

export function unblockUser(id: number) {
  return client.post(`/admin/users/${id}/unblock`)
}

export function getAdminBookings(filters?: BookingFilters) {
  return client.get('/admin/bookings', { params: filters })
}

export function getAdminPayments() {
  return client.get('/admin/payments')
}

export function getAdminReports(date?: string) {
  return client.get(`/admin/reports/daily/${date ?? new Date().toISOString().split('T')[0]}`)
}

export function getAdminReportMonthly(month?: string, year?: string) {
  const now = new Date()
  return client.get(`/admin/reports/monthly/${month ?? now.getMonth() + 1}/${year ?? now.getFullYear()}`)
}

export function getAdminReportYearly(year?: string) {
  return client.get(`/admin/reports/yearly/${year ?? new Date().getFullYear()}`)
}

export function exportReport(params: Record<string, string>) {
  return client.get('/admin/reports/export', { params, responseType: 'blob' })
}

export function toggleBarberAvailability(barberId: number) {
  return client.patch(`/admin/barbers/${barberId}/toggle`)
}

export function getAdminBooking(id: number) {
  return client.get(`/admin/bookings/${id}`)
}

export function updateBookingStatus(bookingId: number, status: string, cancel_reason?: string) {
  return client.patch(`/admin/bookings/${bookingId}/status/${status}`, { cancel_reason })
}

export function deleteAdminBooking(id: number) {
  return client.delete(`/admin/bookings/${id}`)
}
