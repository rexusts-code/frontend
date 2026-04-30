export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const

export type BookingStatus = typeof BOOKING_STATUS[keyof typeof BOOKING_STATUS]

export const BOOKING_STATUS_LABELS = {
  [BOOKING_STATUS.PENDING]: 'Menunggu Konfirmasi',
  [BOOKING_STATUS.CONFIRMED]: 'Dikonfirmasi',
  [BOOKING_STATUS.IN_PROGRESS]: 'Sedang Dilayani',
  [BOOKING_STATUS.COMPLETED]: 'Selesai',
  [BOOKING_STATUS.CANCELLED]: 'Dibatalkan',
} as const

export const BOOKING_STATUS_COLORS = {
  [BOOKING_STATUS.PENDING]: 'bg-yellow-500',
  [BOOKING_STATUS.CONFIRMED]: 'bg-blue-500',
  [BOOKING_STATUS.IN_PROGRESS]: 'bg-purple-500',
  [BOOKING_STATUS.COMPLETED]: 'bg-green-500',
  [BOOKING_STATUS.CANCELLED]: 'bg-red-500',
} as const

export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  BLOCKED: 'blocked',
} as const

export type UserStatus = typeof USER_STATUS[keyof typeof USER_STATUS]

export const USER_STATUS_LABELS = {
  [USER_STATUS.ACTIVE]: 'Aktif',
  [USER_STATUS.INACTIVE]: 'Tidak Aktif',
  [USER_STATUS.BLOCKED]: 'Diblokir',
} as const

export const USER_STATUS_COLORS = {
  [USER_STATUS.ACTIVE]: 'bg-green-500',
  [USER_STATUS.INACTIVE]: 'bg-gray-500',
  [USER_STATUS.BLOCKED]: 'bg-red-500',
} as const

export const BARBER_AVAILABILITY = {
  AVAILABLE: 'available',
  UNAVAILABLE: 'unavailable',
  ON_LEAVE: 'on_leave',
} as const

export const VOUCHER_TYPE = {
  PERCENTAGE: 'percentage',
  FIXED: 'fixed',
} as const

export const DAYS_OF_WEEK = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
] as const

export const MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const
