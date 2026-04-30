export const ROLES = {
  ADMIN: 'admin',
  BARBER: 'barber',
  USER: 'user',
} as const

export type Role = typeof ROLES[keyof typeof ROLES]

export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    'manage_users',
    'manage_bookings',
    'manage_payments',
    'manage_services',
    'manage_barbers',
    'manage_vouchers',
    'view_reports',
    'manage_settings',
  ],
  [ROLES.BARBER]: [
    'view_own_schedule',
    'update_own_schedule',
    'view_own_bookings',
    'update_booking_status',
    'view_own_earnings',
    'view_own_reviews',
  ],
  [ROLES.USER]: [
    'create_booking',
    'view_own_bookings',
    'cancel_booking',
    'make_payment',
    'write_review',
    'use_voucher',
  ],
} as const

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Administrator',
  [ROLES.BARBER]: 'Barber',
  [ROLES.USER]: 'Customer',
} as const

export const ROLE_COLORS = {
  [ROLES.ADMIN]: 'bg-red-500',
  [ROLES.BARBER]: 'bg-blue-500',
  [ROLES.USER]: 'bg-green-500',
} as const
