export const PAYMENT_METHODS = {
  QRIS: 'qris',
  BANK_TRANSFER: 'bank_transfer',
  EWALLET: 'ewallet',
  CREDIT_CARD: 'credit_card',
  CASH: 'cash',
} as const

export type PaymentMethod = typeof PAYMENT_METHODS[keyof typeof PAYMENT_METHODS]

export const PAYMENT_METHOD_LABELS = {
  [PAYMENT_METHODS.QRIS]: 'QRIS',
  [PAYMENT_METHODS.BANK_TRANSFER]: 'Transfer Bank',
  [PAYMENT_METHODS.EWALLET]: 'E-Wallet',
  [PAYMENT_METHODS.CREDIT_CARD]: 'Kartu Kredit',
  [PAYMENT_METHODS.CASH]: 'Tunai',
} as const

export const PAYMENT_METHOD_ICONS = {
  [PAYMENT_METHODS.QRIS]: 'qrcode',
  [PAYMENT_METHODS.BANK_TRANSFER]: 'bank',
  [PAYMENT_METHODS.EWALLET]: 'wallet',
  [PAYMENT_METHODS.CREDIT_CARD]: 'card',
  [PAYMENT_METHODS.CASH]: 'cash',
} as const

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const

export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS]

export const PAYMENT_STATUS_LABELS = {
  [PAYMENT_STATUS.PENDING]: 'Menunggu Pembayaran',
  [PAYMENT_STATUS.PAID]: 'Lunas',
  [PAYMENT_STATUS.FAILED]: 'Gagal',
  [PAYMENT_STATUS.REFUNDED]: 'Dikembalikan',
} as const

export const PAYMENT_STATUS_COLORS = {
  [PAYMENT_STATUS.PENDING]: 'bg-yellow-500',
  [PAYMENT_STATUS.PAID]: 'bg-green-500',
  [PAYMENT_STATUS.FAILED]: 'bg-red-500',
  [PAYMENT_STATUS.REFUNDED]: 'bg-blue-500',
} as const

export const EWALLET_PROVIDERS = {
  GOPAY: 'gopay',
  OVO: 'ovo',
  DANA: 'dana',
  LINKAJA: 'linkaja',
  SHOPEEPAY: 'shopeepay',
} as const

export const BANK_PROVIDERS = {
  BCA: 'bca',
  MANDIRI: 'mandiri',
  BNI: 'bni',
  BRI: 'bri',
  PERMATA: 'permata',
} as const
