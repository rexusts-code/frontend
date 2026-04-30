import { ROUTES } from './rute'

export const MENU = {
  // Public menu
  PUBLIC: [
    { label: 'Beranda', href: ROUTES.HOME },
    { label: 'Layanan', href: ROUTES.SERVICES },
    { label: 'Barber', href: ROUTES.BARBERS },
    { label: 'Promo', href: ROUTES.PROMO },
    { label: 'Kontak', href: ROUTES.CONTACT },
  ],

  // User menu
  USER: [
    { label: 'Dasbor', href: ROUTES.USER_DASHBOARD, icon: 'home' },
    { label: 'Booking Baru', href: ROUTES.USER_BOOKING, icon: 'calendar' },
    { label: 'Riwayat', href: ROUTES.USER_HISTORY, icon: 'history' },
    { label: 'Profil', href: ROUTES.USER_PROFILE, icon: 'user' },
    { label: 'Notifikasi', href: ROUTES.USER_NOTIFICATIONS, icon: 'bell' },
  ],

  // Admin menu
  ADMIN: [
    { label: 'Dasbor', href: ROUTES.ADMIN_DASHBOARD, icon: 'home' },
    { label: 'Pengguna', href: ROUTES.ADMIN_USERS, icon: 'users' },
    { label: 'Pemesanan', href: ROUTES.ADMIN_BOOKINGS, icon: 'calendar' },
    { label: 'Pembayaran', href: ROUTES.ADMIN_PAYMENTS, icon: 'payment' },
    { label: 'Layanan', href: ROUTES.ADMIN_SERVICES, icon: 'service' },
    { label: 'Barber', href: ROUTES.ADMIN_BARBERS, icon: 'barber' },
    { label: 'Voucher', href: ROUTES.ADMIN_VOUCHERS, icon: 'voucher' },
    { label: 'Laporan', href: ROUTES.ADMIN_REPORTS, icon: 'chart' },
    { label: 'Pengaturan', href: ROUTES.ADMIN_SETTINGS, icon: 'settings' },
  ],

  // Barber menu
  BARBER: [
    { label: 'Dasbor', href: ROUTES.BARBER_DASHBOARD, icon: 'home' },
    { label: 'Jadwal', href: ROUTES.BARBER_SCHEDULE, icon: 'calendar' },
    { label: 'Booking Saya', href: ROUTES.BARBER_BOOKINGS, icon: 'booking' },
    { label: 'Riwayat', href: ROUTES.BARBER_HISTORY, icon: 'history' },
    { label: 'Penghasilan', href: ROUTES.BARBER_EARNINGS, icon: 'money' },
    { label: 'Profil', href: ROUTES.BARBER_PROFILE, icon: 'user' },
  ],
} as const

export const FOOTER_LINKS = {
  COMPANY: [
    { label: 'Tentang Kami', href: ROUTES.ABOUT },
    { label: 'Karir', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  SUPPORT: [
    { label: 'FAQ', href: '#' },
    { label: 'Syarat & Ketentuan', href: '#' },
    { label: 'Kebijakan Privasi', href: '#' },
  ],
  CONTACT: [
    { label: 'Hubungi Kami', href: ROUTES.CONTACT },
    { label: 'Lokasi', href: '#' },
  ],
} as const
