export const SUCCESS_MESSAGES = {
  LOGIN: 'Berhasil masuk',
  LOGOUT: 'Berhasil keluar',
  REGISTER: 'Registrasi berhasil',
  BOOKING_CREATE: 'Booking berhasil dibuat',
  BOOKING_UPDATE: 'Booking berhasil diupdate',
  BOOKING_CANCEL: 'Booking berhasil dibatalkan',
  PAYMENT_SUCCESS: 'Pembayaran berhasil',
  PROFILE_UPDATE: 'Profil berhasil diupdate',
  PASSWORD_CHANGE: 'Password berhasil diubah',
  VOUCHER_APPLY: 'Voucher berhasil diterapkan',
  REVIEW_SUBMIT: 'Review berhasil dikirim',
  DATA_EXPORT: 'Data berhasil diekspor',
} as const

export const ERROR_MESSAGES = {
  LOGIN_FAILED: 'Email atau password salah',
  REGISTER_FAILED: 'Registrasi gagal',
  BOOKING_CREATE_FAILED: 'Gagal membuat booking',
  BOOKING_UPDATE_FAILED: 'Gagal mengupdate booking',
  BOOKING_CANCEL_FAILED: 'Gagal membatalkan booking',
  PAYMENT_FAILED: 'Pembayaran gagal',
  PROFILE_UPDATE_FAILED: 'Gagal mengupdate profil',
  PASSWORD_CHANGE_FAILED: 'Gagal mengubah password',
  VOUCHER_INVALID: 'Kode voucher tidak valid',
  REVIEW_SUBMIT_FAILED: 'Gagal mengirim review',
  DATA_EXPORT_FAILED: 'Gagal mengekspor data',
  NETWORK_ERROR: 'Kesalahan jaringan, coba lagi',
  UNAUTHORIZED: 'Anda harus login untuk mengakses',
  FORBIDDEN: 'Anda tidak memiliki akses',
  NOT_FOUND: 'Data tidak ditemukan',
  SERVER_ERROR: 'Terjadi kesalahan pada server',
} as const

export const VALIDATION_MESSAGES = {
  REQUIRED: 'Wajib diisi',
  EMAIL_INVALID: 'Format email tidak valid',
  PHONE_INVALID: 'Format nomor telepon tidak valid',
  PASSWORD_SHORT: 'Password minimal 8 karakter',
  PASSWORD_WEAK: 'Password harus mengandung huruf kapital, huruf kecil, dan angka',
  PASSWORD_MISMATCH: 'Password tidak sama',
  DATE_INVALID: 'Tanggal tidak valid',
  DATE_FUTURE: 'Tanggal harus di masa depan',
  MIN_VALUE: 'Nilai terlalu kecil',
  MAX_VALUE: 'Nilai terlalu besar',
} as const

export const CONFIRM_MESSAGES = {
  BOOKING_CANCEL: 'Yakin ingin membatalkan booking?',
  LOGOUT: 'Yakin ingin keluar?',
  ACCOUNT_DELETE: 'Yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan.',
  DATA_DELETE: 'Yakin ingin menghapus data ini?',
} as const

export const EMPTY_MESSAGES = {
  NO_BOOKINGS: 'Belum ada booking',
  NO_PAYMENTS: 'Belum ada pembayaran',
  NO_NOTIFICATIONS: 'Belum ada notifikasi',
  NO_REVIEWS: 'Belum ada review',
  NO_VOUCHERS: 'Belum ada voucher',
  NO_DATA: 'Belum ada data',
} as const
