import type { User } from './pengguna'
import type { Booking } from './pemesanan'

export interface Payment {
  id: number
  booking_id: number
  user_id: number
  amount: number
  payment_method: string
  status: 'pending' | 'paid' | 'failed' | 'refunded'
  transaction_id?: string
  payment_id?: string
  paid_at?: string
  refund_reason?: string
  refunded_at?: string
  payment_proof?: string
  refund_bank_name?: string
  refund_account_number?: string
  refund_account_name?: string
  booking?: Booking
  user?: User
  created_at: string
  updated_at: string
}

export interface CreatePaymentRequest {
  booking_id: number
  payment_method: string
  voucher_code?: string
}

export interface PaymentCallbackRequest {
  transaction_id: string
  status: string
  amount: number
}

export interface PaymentFilters {
  page?: number
  limit?: number
  status?: string
  payment_method?: string
  date_from?: string
  date_to?: string
}
