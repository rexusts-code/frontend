import { useState, useCallback } from 'react'
import {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from '../api/notifikasi'

interface Notification {
  id: number
  type: string
  title: string
  message: string
  is_read: boolean
  created_at: string
}

interface UseNotifReturn {
  notifications: Notification[]
  unreadCount: number
  loading: boolean
  error: string | null
  fetchNotifications: () => Promise<void>
  fetchUnreadCount: () => Promise<void>
  markRead: (id: number) => Promise<void>
  markAllRead: () => Promise<void>
  deleteNotif: (id: number) => Promise<void>
}

export function useNotif(): UseNotifReturn {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchNotifications = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getNotifications()
      setNotifications(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch notifications'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchUnreadCount = useCallback(async () => {
    try {
      const { data } = await getUnreadCount()
      setUnreadCount(data.count)
    } catch (err: unknown) {
      console.error('Failed to fetch unread count:', err)
    }
  }, [])

  const markRead = useCallback(async (id: number) => {
    try {
      await markAsRead(id)
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      )
      setUnreadCount((prev) => Math.max(0, prev - 1))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to mark as read'
      setError(message)
    }
  }, [])

  const markAllRead = useCallback(async () => {
    try {
      await markAllAsRead()
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })))
      setUnreadCount(0)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to mark all as read'
      setError(message)
    }
  }, [])

  const deleteNotif = useCallback(async (id: number) => {
    try {
      await deleteNotification(id)
      setNotifications((prev) => prev.filter((n) => n.id !== id))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete notification'
      setError(message)
    }
  }, [])

  return {
    notifications,
    unreadCount,
    loading,
    error,
    fetchNotifications,
    fetchUnreadCount,
    markRead,
    markAllRead,
    deleteNotif,
  }
}
