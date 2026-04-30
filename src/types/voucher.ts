export interface Voucher {
  id: number
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_purchase: number
  max_discount?: number
  valid_from: string
  valid_until: string
  usage_limit?: number
  used_count: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface CreateVoucherRequest {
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

export interface ValidateVoucherRequest {
  code: string
  total_amount: number
}

export interface ValidateVoucherResponse {
  valid: boolean
  discount_amount: number
  message?: string
}
