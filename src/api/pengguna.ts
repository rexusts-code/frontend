import { client } from './klien'

export interface UpdateProfile {
  name?: string
  email?: string
  phone?: string
  avatar?: string
}

export interface ChangePassword {
  current_password: string
  new_password: string
  new_password_confirmation: string
}

export function getProfile() {
  return client.get('/me')
}

export function updateProfile(data: UpdateProfile) {
  return client.put('/me', data)
}

export function getMyBookings() {
  return client.get('/bookings')
}

export function getHistory() {
  return client.get('/history')
}

export function getNotifications() {
  return client.get('/notifications')
}

export function getUnreadNotifications() {
  return client.get('/notifications/unread')
}

export function markAsRead(id: number) {
  return client.post(`/notifications/${id}/read`)
}

export function markAllAsRead() {
  return client.post('/notifications/read-all')
}

export function deleteAccount() {
  return client.delete('/users/account')
}

export function changePassword(data: ChangePassword) {
  return client.put('/profile/password', {
    current_password: data.current_password,
    password: data.new_password,
    password_confirmation: data.new_password_confirmation,
  })
}
