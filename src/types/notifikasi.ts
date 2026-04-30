export interface Notification {
  id: number
  user_id: number
  type: string
  title: string
  message: string
  data?: unknown
  is_read: boolean
  read_at?: string
  created_at: string
}

export interface NotificationSettings {
  email_notifications: boolean
  sms_notifications: boolean
  push_notifications: boolean
  booking_confirmation: boolean
  booking_reminder: boolean
  payment_status: boolean
  promotional: boolean
}

export interface CreateNotificationRequest {
  user_id?: number
  type: string
  title: string
  message: string
  data?: unknown
}
