import { client } from './klien'

export interface AppSettings {
  site_name: string
  site_description: string
  contact_email: string
  contact_phone: string
  address: string
  social_links: {
    facebook?: string
    instagram?: string
    twitter?: string
  }
}

// Public — get all settings (no auth)
export function getSettings() {
  return client.get('/settings')
}

// Admin — update a single setting by key
export function updateSetting(key: string, value: unknown) {
  return client.put(`/admin/settings/${key}`, { value })
}

// Admin — batch update multiple settings at once
export function updateSettings(data: Record<string, unknown>) {
  return client.post('/admin/settings', data)
}

// Convenience wrappers using the batch endpoint
export function getGeneralSettings() {
  return client.get('/settings')
}

export function updateGeneralSettings(data: Record<string, unknown>) {
  return client.post('/admin/settings', data)
}

export function getPaymentSettings() {
  return client.get('/settings')
}

export function updatePaymentSettings(data: Record<string, unknown>) {
  return client.post('/admin/settings', data)
}

export function getNotificationSettings() {
  return client.get('/settings')
}

export function updateNotificationSettings(data: Record<string, unknown>) {
  return client.post('/admin/settings', data)
}

// Not yet implemented on backend — placeholder for future use
export function backupData() {
  return client.post('/admin/maintenance/backup')
}
