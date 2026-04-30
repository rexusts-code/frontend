export const ROUTES = {
  // Public routes
  HOME: '/',
  SERVICES: '/services',
  BARBERS: '/barbers',
  PROMO: '/promo',
  CONTACT: '/contact',
  ABOUT: '/about',

  // Auth routes
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT: '/forgot',
  RESET: '/reset-password/:token',
  VERIFY: '/verify-email/:token',

  // User routes
  USER_DASHBOARD: '/u/:slug/dashboard',
  USER_BOOKING: '/u/:slug/booking',
  USER_BOOKING_DETAIL: '/u/:slug/booking/:id',
  USER_BOOKING_EDIT: '/u/:slug/booking/:id/edit',
  USER_PAYMENT: '/u/:slug/payment',
  USER_HISTORY: '/u/:slug/history',
  USER_PROFILE: '/u/:slug/profile',
  USER_SETTINGS: '/u/:slug/settings',
  USER_NOTIFICATIONS: '/u/:slug/notifications',
  USER_VOUCHERS: '/u/:slug/vouchers',
  USER_HELP: '/u/:slug/help',
  USER_BOOKING_CANCEL: '/u/:slug/booking/:id/cancel',
  USER_BOOKING_REVIEW: '/u/:slug/booking/:id/review',

  // Admin routes
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_USER_DETAIL: '/admin/users/:id',
  ADMIN_BOOKINGS: '/admin/bookings',
  ADMIN_BOOKING_DETAIL: '/admin/bookings/:id',
  ADMIN_PAYMENTS: '/admin/payments',
  ADMIN_SERVICES: '/admin/services',
  ADMIN_BARBERS: '/admin/barbers',
  ADMIN_VOUCHERS: '/admin/vouchers',
  ADMIN_REPORTS: '/admin/reports',
  ADMIN_INCOMES: '/admin/incomes',
  ADMIN_SETTINGS: '/admin/settings',

  // Barber routes
  BARBER_DASHBOARD: '/b/:slug/dashboard',
  BARBER_SCHEDULE: '/b/:slug/schedule',
  BARBER_BOOKINGS: '/b/:slug/bookings',
  BARBER_BOOKING_DETAIL: '/b/:slug/booking/:id',
  BARBER_HISTORY: '/b/:slug/history',
  BARBER_EARNINGS: '/b/:slug/earnings',
  BARBER_PROFILE: '/b/:slug/profile',
  BARBER_REVIEWS: '/b/:slug/reviews',
  BARBER_PORTFOLIO: '/b/:slug/portfolio',

  // Payment routes
  PAYMENT: '/payment',
  PAYMENT_STATUS: '/payment/status',
  PAYMENT_SUCCESS: '/payment/success',
  PAYMENT_FAILED: '/payment/failed',
  PAYMENT_INVOICE: '/payment/invoice/:id',

  // 404
  NOT_FOUND: '*',
} as const

export const PUBLIC_ROUTES = [
  ROUTES.HOME,
  ROUTES.SERVICES,
  ROUTES.BARBERS,
  ROUTES.PROMO,
  ROUTES.CONTACT,
  ROUTES.ABOUT,
  ROUTES.LOGIN,
  ROUTES.REGISTER,
]

export const PROTECTED_ROUTES = [
  ROUTES.USER_DASHBOARD,
  ROUTES.USER_BOOKING,
  ROUTES.USER_HISTORY,
  ROUTES.USER_PROFILE,
  ROUTES.USER_SETTINGS,
  ROUTES.USER_NOTIFICATIONS,
]

export const ADMIN_ROUTES = [
  ROUTES.ADMIN_DASHBOARD,
  ROUTES.ADMIN_USERS,
  ROUTES.ADMIN_BOOKINGS,
  ROUTES.ADMIN_PAYMENTS,
  ROUTES.ADMIN_SERVICES,
  ROUTES.ADMIN_BARBERS,
  ROUTES.ADMIN_VOUCHERS,
  ROUTES.ADMIN_REPORTS,
  ROUTES.ADMIN_INCOMES,
  ROUTES.ADMIN_SETTINGS,
]

export const BARBER_ROUTES = [
  ROUTES.BARBER_DASHBOARD,
  ROUTES.BARBER_SCHEDULE,
  ROUTES.BARBER_BOOKINGS,
  ROUTES.BARBER_HISTORY,
  ROUTES.BARBER_EARNINGS,
  ROUTES.BARBER_PROFILE,
  ROUTES.BARBER_PORTFOLIO,
]
