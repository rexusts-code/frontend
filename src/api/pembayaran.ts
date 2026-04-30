import { client } from './klien'

export interface CreatePayment {
  booking_id: number
  method: string
  voucher_code?: string
}

export function getPayments() {
  return client.get('/payments')
}

export function getAdminPayments() {
  return client.get('/admin/payments')
}

export function getPayment(id: number) {
  return client.get(`/payments/${id}`)
}

export function createPayment(bookingId: number, data: any) {
  if (data.evidence) {
    const formData = new FormData()
    formData.append('method', data.method)
    if (data.type) formData.append('type', data.type)
    if (data.voucher_code) formData.append('voucher_code', data.voucher_code)
    formData.append('evidence', data.evidence)
    
    return client.post(`/payments/${bookingId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
  return client.post(`/payments/${bookingId}`, data)
}

export function getPaymentStatus(bookingId: number) {
  return client.get(`/payments/${bookingId}/status`)
}

export function confirmPayment(id: number) {
  return client.post(`/payments/${id}/confirm`)
}

export function rejectPayment(id: number) {
  return client.post(`/payments/${id}/reject`)
}

export function refundPayment(id: number) {
  return client.post(`/payments/${id}/refund`)
}

export function adminConfirmPayment(id: number) {
  return client.post(`/admin/payments/${id}/confirm`)
}

export function adminRejectPayment(id: number) {
  return client.post(`/admin/payments/${id}/reject`)
}

export function adminRefundPayment(id: number) {
  return client.post(`/admin/payments/${id}/refund`)
}

export function getPendingPayments() {
  return client.get('/payments/pending')
}

export function submitRefundInfo(bookingId: number, data: { refund_bank_name: string, refund_account_number: string, refund_account_name: string }) {
  return client.post(`/payments/${bookingId}/refund-info`, data)
}
