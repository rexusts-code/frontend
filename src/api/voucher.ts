import { client } from './klien'

export interface CreateVoucher {
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_purchase: number
  max_discount?: number
  valid_from: string
  valid_until: string
  usage_limit?: number
  is_active?: boolean
}

export interface ValidateVoucher {
  code: string
  total_amount: number
}

export function getVouchers() {
  return client.get('/vouchers')
}

export function getMyVouchers() {
  return client.get('/vouchers/my-vouchers')
}

export function validateVoucher(data: ValidateVoucher) {
  return client.post('/vouchers/check', data)
}

export function claimVoucher(code: string) {
  return client.post(`/vouchers/${code}/claim`)
}

export function createVoucher(data: CreateVoucher) {
  return client.post('/vouchers', data)
}

export function updateVoucher(id: number, data: Partial<CreateVoucher>) {
  return client.put(`/vouchers/${id}`, data)
}

export function deleteVoucher(id: number) {
  return client.delete(`/vouchers/${id}`)
}

export function applyVoucher(code: string, bookingId: number) {
  return client.post(`/vouchers/${code}/apply`, { booking_id: bookingId })
}

// Admin endpoints
export function getAdminVouchers() {
  return client.get('/admin/vouchers')
}

export function adminCreateVoucher(data: CreateVoucher) {
  return client.post('/admin/vouchers', data)
}

export function adminUpdateVoucher(id: number, data: Partial<CreateVoucher>) {
  return client.put(`/admin/vouchers/${id}`, data)
}

export function adminDeleteVoucher(id: number) {
  return client.delete(`/admin/vouchers/${id}`)
}
