import { client } from './klien'

export interface Notification {
  id: number
  type: string
  title: string
  message: string
  is_read: boolean
  created_at: string
}

export function getNotifications() {
  return client.get('/notifications')
}

export function getUnreadCount() {
  return client.get('/notifications/unread')
}

export function markAsRead(id: number) {
  return client.post(`/notifications/${id}/read`)
}

export function markAllAsRead() {
  return client.post('/notifications/read-all')
}

export function deleteNotification(id: number) {
  return client.delete(`/notifications/${id}`)
}
