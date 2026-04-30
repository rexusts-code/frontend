export interface User {
  id: number
  name: string
  email: string
  phone: string
  role: 'admin' | 'barber' | 'user'
  membership_level?: 'Member' | 'Silver' | 'Gold' | 'Master'
  avatar?: string
  is_active: boolean
  slug?: string
  email_verified_at?: string
  created_at: string
  updated_at: string
}

export interface UpdateProfileRequest {
  name?: string
  email?: string
  phone?: string
  avatar?: string
}

export interface ChangePasswordRequest {
  current_password: string
  new_password: string
  new_password_confirmation: string
}

export interface UserSettings {
  email_notifications: boolean
  sms_notifications: boolean
  push_notifications: boolean
  language: string
  timezone: string
}
