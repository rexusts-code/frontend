import { client } from './klien'

export interface CreateService {
  name: string
  description: string
  price: number
  duration: number
  image?: string
  is_active?: boolean
}

export interface UpdateService {
  name?: string
  description?: string
  price?: number
  duration?: number
  image?: string
  is_active?: boolean
}

export function getServices() {
  return client.get('/services')
}

export function getService(id: number) {
  return client.get(`/services/${id}`)
}

export function createService(data: CreateService) {
  return client.post('/services', data)
}

export function updateService(id: number, data: UpdateService) {
  return client.put(`/services/${id}`, data)
}

export function deleteService(id: number) {
  return client.delete(`/services/${id}`)
}

// Admin endpoints
export function getAdminServices() {
  return client.get('/admin/services')
}

export function adminCreateService(data: CreateService) {
  return client.post('/admin/services', data)
}

export function adminUpdateService(id: number, data: UpdateService) {
  return client.put(`/admin/services/${id}`, data)
}

export function adminDeleteService(id: number) {
  return client.delete(`/admin/services/${id}`)
}
