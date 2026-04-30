import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { ROUTES } from './constants/indeks'
import { useAuth, useSettings } from './hooks/indeks'

// Auth pages
import Login from './pages/auth/Masuk'
import Register from './pages/auth/Daftar'
import Forgot from './pages/auth/Lupa'
import Reset from './pages/auth/AturUlang'

// Landing pages
import { Home } from './pages/landing/Beranda'
import Services from './pages/landing/Layanan'
import Barbers from './pages/landing/TukangCukur'
import Promo from './pages/landing/Promo'
import Contact from './pages/landing/Kontak'
import About from './pages/landing/Tentang'

// User pages
import UserDashboard from './pages/user/Dasbor'
import UserBooking from './pages/user/Pemesanan'
import UserHistory from './pages/user/Riwayat'
import UserProfile from './pages/user/Profil'
import UserSettings from './pages/user/Pengaturan'
import UserNotifications from './pages/user/Notifikasi'
import UserPayment from './pages/user/Pembayaran'
import UserVouchers from './pages/user/VoucherSaya'
import BookingDetail from './pages/user/DetailPemesanan'
import EditBooking from './pages/user/UbahPemesanan'
import CancelBooking from './pages/user/BatalkanPemesanan'
import Review from './pages/user/Ulasan'
import { Help } from './pages/user/Bantuan'

// Admin pages
import AdminDashboard from './pages/admin/Dasbor'
import AdminUsers from './pages/admin/Pengguna'
import AdminBookings from './pages/admin/Pemesanan'
import AdminPayments from './pages/admin/Pembayaran'
import AdminServices from './pages/admin/Layanan'
import AdminBarbers from './pages/admin/TukangCukur'
import AdminVouchers from './pages/admin/Voucher'
import AdminReports from './pages/admin/Laporan'
import AdminRevenue from './pages/admin/Pendapatan'
import AdminSettings from './pages/admin/Pengaturan'

// Barber pages
import BarberDashboard from './pages/barber/Dasbor'
import BarberSchedule from './pages/barber/Jadwal'
import BarberBookings from './pages/barber/PemesananSaya'
import BarberHistory from './pages/barber/Riwayat'
import BarberEarnings from './pages/barber/Penghasilan'
import BarberProfile from './pages/barber/Profil'
import BarberReviews from './pages/barber/UlasanSaya'
import BarberPortfolio from './pages/barber/Portofolio'

// Payment pages
import Payment from './pages/payment/Pembayaran'
import PaymentStatus from './pages/payment/Status'
import PaymentSuccess from './pages/payment/Sukses'
import PaymentFailed from './pages/payment/Gagal'
import InvoiceDetail from './pages/payment/DetailFaktur'

// Common
import NotFound from './pages/TidakDitemukan'
import { PrivateRoute } from './components/common/RutePrivat'
import { AdminRoute } from './components/common/RuteAdmin'
import { BarberRoute } from './components/common/RuteTukangCukur'
import { GuestRoute } from './components/common/RuteTamu'

function App() {
  const { token, loading, fetchUser } = useAuth()
  const { fetchSettings } = useSettings()

  useEffect(() => {
    if (token) fetchUser()
  }, [token, fetchUser])

  useEffect(() => {
    fetchSettings()
  }, [fetchSettings])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    )
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.SERVICES} element={<Services />} />
      <Route path={ROUTES.BARBERS} element={<Barbers />} />
      <Route path={ROUTES.PROMO} element={<Promo />} />
      <Route path={ROUTES.CONTACT} element={<Contact />} />
      <Route path={ROUTES.ABOUT} element={<About />} />

      {/* Auth routes */}
      <Route path={ROUTES.LOGIN} element={<GuestRoute><Login /></GuestRoute>} />
      <Route path={ROUTES.REGISTER} element={<GuestRoute><Register /></GuestRoute>} />
      <Route path={ROUTES.FORGOT} element={<GuestRoute><Forgot /></GuestRoute>} />
      <Route path={ROUTES.RESET} element={<GuestRoute><Reset /></GuestRoute>} />

      {/* User routes */}
      <Route path={ROUTES.USER_DASHBOARD} element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
      <Route path={ROUTES.USER_BOOKING} element={<PrivateRoute><UserBooking /></PrivateRoute>} />
      <Route path={ROUTES.USER_BOOKING_DETAIL} element={<PrivateRoute><BookingDetail /></PrivateRoute>} />
      <Route path={ROUTES.USER_BOOKING_EDIT} element={<PrivateRoute><EditBooking /></PrivateRoute>} />
      <Route path={ROUTES.USER_HISTORY} element={<PrivateRoute><UserHistory /></PrivateRoute>} />
      <Route path={ROUTES.USER_PROFILE} element={<PrivateRoute><UserProfile /></PrivateRoute>} />
      <Route path={ROUTES.USER_SETTINGS} element={<PrivateRoute><UserSettings /></PrivateRoute>} />
      <Route path={ROUTES.USER_NOTIFICATIONS} element={<PrivateRoute><UserNotifications /></PrivateRoute>} />
      <Route path={ROUTES.USER_PAYMENT} element={<PrivateRoute><UserPayment /></PrivateRoute>} />
      <Route path={ROUTES.USER_VOUCHERS} element={<PrivateRoute><UserVouchers /></PrivateRoute>} />
      <Route path={ROUTES.USER_HELP} element={<PrivateRoute><Help /></PrivateRoute>} />
      <Route path={ROUTES.USER_BOOKING_CANCEL} element={<PrivateRoute><CancelBooking /></PrivateRoute>} />
      <Route path={ROUTES.USER_BOOKING_REVIEW} element={<PrivateRoute><Review /></PrivateRoute>} />

      {/* Admin routes */}
      <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_USERS} element={<AdminRoute><AdminUsers /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_BOOKINGS} element={<AdminRoute><AdminBookings /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_PAYMENTS} element={<AdminRoute><AdminPayments /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_SERVICES} element={<AdminRoute><AdminServices /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_BARBERS} element={<AdminRoute><AdminBarbers /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_VOUCHERS} element={<AdminRoute><AdminVouchers /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_REPORTS} element={<AdminRoute><AdminReports /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_INCOMES} element={<AdminRoute><AdminRevenue /></AdminRoute>} />
      <Route path={ROUTES.ADMIN_SETTINGS} element={<AdminRoute><AdminSettings /></AdminRoute>} />

      {/* Barber routes */}
      <Route path={ROUTES.BARBER_DASHBOARD} element={<BarberRoute><BarberDashboard /></BarberRoute>} />
      <Route path={ROUTES.BARBER_SCHEDULE} element={<BarberRoute><BarberSchedule /></BarberRoute>} />
      <Route path={ROUTES.BARBER_BOOKINGS} element={<BarberRoute><BarberBookings /></BarberRoute>} />
      <Route path={ROUTES.BARBER_HISTORY} element={<BarberRoute><BarberHistory /></BarberRoute>} />
      <Route path={ROUTES.BARBER_EARNINGS} element={<BarberRoute><BarberEarnings /></BarberRoute>} />
      <Route path={ROUTES.BARBER_PROFILE} element={<BarberRoute><BarberProfile /></BarberRoute>} />
      <Route path={ROUTES.BARBER_REVIEWS} element={<BarberRoute><BarberReviews /></BarberRoute>} />
      <Route path={ROUTES.BARBER_PORTFOLIO} element={<BarberRoute><BarberPortfolio /></BarberRoute>} />

      {/* Payment routes */}
      <Route path={ROUTES.PAYMENT} element={<PrivateRoute><Payment /></PrivateRoute>} />
      <Route path={ROUTES.PAYMENT_STATUS} element={<PrivateRoute><PaymentStatus /></PrivateRoute>} />
      <Route path={ROUTES.PAYMENT_SUCCESS} element={<PrivateRoute><PaymentSuccess /></PrivateRoute>} />
      <Route path={ROUTES.PAYMENT_FAILED} element={<PrivateRoute><PaymentFailed /></PrivateRoute>} />
      <Route path={ROUTES.PAYMENT_INVOICE.replace(':id', '*')} element={<PrivateRoute><InvoiceDetail /></PrivateRoute>} />

      {/* 404 */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
      <Route path="*" element={<Navigate to={ROUTES.NOT_FOUND} replace />} />
    </Routes>
  )
}

export default App
