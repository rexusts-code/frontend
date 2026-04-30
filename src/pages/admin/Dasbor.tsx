import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { ROUTES } from '../../constants/indeks'
import { Link } from 'react-router-dom'
import {
  UsersIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  ScissorsIcon,
  HomeIcon,
  CreditCardIcon,
  TagIcon,
  ChartBarIcon,
  CogIcon,
  TrashIcon
} from '@heroicons/react/24/outline'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getAdminDashboard } from '../../api/dasbor'
import { useAuth } from '../../hooks/indeks'
import type { DashboardStats, Booking } from '../../types/indeks'

const statusClass: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-400',
  confirmed: 'bg-blue-500/10 text-blue-400',
  completed: 'bg-green-500/10 text-green-400',
  cancelled: 'bg-red-500/10 text-red-400',
}

interface DashboardData {
  stats: DashboardStats;
  recent_bookings: Booking[];
}

export default function AdminDashboard() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const res = await getAdminDashboard()
      setData(res.data.data ?? res.data)
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } }
      toast.error(err?.response?.data?.message ?? 'Gagal memuat dashboard')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (loading || !data) {
    return (
      <AdminLayout title="Dasbor" subtitle="Menyinkronkan Pusat Kendali...">
        <div className="flex flex-col items-center justify-center py-40 space-y-6">
          <div className="w-16 h-16 border-4 border-[#d4af37]/10 border-t-[#d4af37] rounded-full animate-spin"></div>
          <p className="text-gray-600 font-black uppercase tracking-[0.4em] text-[10px]">Otorisasi Akses Elite...</p>
        </div>
      </AdminLayout>
    )
  }

  const stats = data.stats || { total_users: 0, total_bookings: 0, total_revenue: 0, total_services: 0 }
  const recentBookings = data.recent_bookings || []

  const navItems = [
    { icon: <HomeIcon className="w-6 h-6" />, label: 'Dasbor', href: ROUTES.USER_DASHBOARD, color: 'text-[#d4af37]' },
    { icon: <UsersIcon className="w-6 h-6" />, label: 'Pengguna', href: ROUTES.ADMIN_USERS, color: 'text-white' },
    { icon: <CalendarIcon className="w-6 h-6" />, label: 'Booking', href: ROUTES.ADMIN_BOOKINGS, color: 'text-white' },
    { icon: <CreditCardIcon className="w-6 h-6" />, label: 'Pembayaran', href: ROUTES.ADMIN_PAYMENTS, color: 'text-white' },
    { icon: <ScissorsIcon className="w-6 h-6" />, label: 'Layanan', href: ROUTES.ADMIN_SERVICES, color: 'text-white' },
    { icon: <CurrencyDollarIcon className="w-6 h-6" />, label: 'Barber', href: ROUTES.ADMIN_BARBERS, color: 'text-white' },
    { icon: <TagIcon className="w-6 h-6" />, label: 'Voucher', href: ROUTES.ADMIN_VOUCHERS, color: 'text-white' },
    { icon: <CogIcon className="w-6 h-6" />, label: 'Setelan', href: ROUTES.ADMIN_SETTINGS, color: 'text-white' },
  ]

  const statsCards = [
    { icon: <UsersIcon className="w-5 h-5" />, label: 'Total Pelanggan', value: stats.total_users ?? 0, trend: '+12% Up' },
    { icon: <CalendarIcon className="w-5 h-5" />, label: 'Booking Bulan Ini', value: stats.total_bookings ?? 0, trend: '+5% Up' },
    { icon: <CurrencyDollarIcon className="w-5 h-5" />, label: 'Total Pendapatan', value: stats.total_revenue ? `Rp ${(stats.total_revenue / 1000000).toFixed(1)}jt` : 'Rp 0', trend: 'Elite Status' },
    { icon: <ScissorsIcon className="w-5 h-5" />, label: 'Layanan Aktif', value: stats.total_services ?? 0, trend: 'Optimized' },
  ]

  return (
    <AdminLayout title="Panel Kontrol" subtitle="Pusat Kendali TheBarber">
      {/* Dynamic Background Element */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-[0.03] z-0">
        <img src="https://images.unsplash.com/photo-1585747860019-8901a5c88014?w=1920&q=80" className="w-full h-full object-cover" alt="" />
      </div>

      {/* Stats Summary Area */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 relative z-10">
        {statsCards.map((s, i) => (
          <div key={i} className="glass-card !bg-white/[0.03] border-white/5 !p-8 !rounded-[2rem] hover:border-[#d4af37]/30 transition-all duration-500 group">
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-[#d4af37]/70 bg-[#d4af37]/5 px-3 py-1 rounded-full">{s.trend}</span>
            </div>
            <p className="text-gray-500 text-[9px] font-black uppercase tracking-[0.3em] mb-2">{s.label}</p>
            <p className="text-3xl font-black text-white italic tracking-tighter">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Navigation Hub */}
      <div className="mb-20 relative z-10">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-0.5 w-8 bg-[#d4af37]"></div>
          <h3 className="text-white font-black text-[10px] uppercase tracking-[0.5em]">Navigasi Strategis</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {navItems.map((item, i) => (
            <Link key={i} to={item.href.replace(':slug', slug)}
              className="glass-card flex flex-col items-center justify-center text-center !p-6 hover:border-[#d4af37] transition-all group active:scale-95 shadow-2xl">
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${item.color} mb-4 group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-500`}>
                {item.icon}
              </div>
              <p className="text-white font-black text-[9px] uppercase tracking-widest group-hover:text-[#d4af37] transition-colors">{item.label}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
        {/* Recent Bookings */}
        <div className="lg:col-span-2 glass-card !bg-white/[0.01] !p-0 !rounded-[2.5rem] overflow-hidden border-white/5 shadow-2xl">
          <div className="px-10 py-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-4">
              <CalendarIcon className="w-5 h-5 text-[#d4af37]" />
              <h3 className="text-white font-black italic text-lg tracking-tight">Aktivitas Pemesanan</h3>
            </div>
            <Link to={ROUTES.ADMIN_BOOKINGS} className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-[#d4af37] transition-all">Manajemen Data →</Link>
          </div>
          <div className="divide-y divide-white/5">
            {recentBookings.map((b) => (
              <div key={b.id} className="px-10 py-6 flex items-center justify-between hover:bg-white/[0.03] transition-all group">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center border border-[#d4af37]/20 text-[#d4af37] font-black italic">
                    {b.user?.name?.charAt(0) || 'A'}
                  </div>
                  <div>
                    <p className="text-white font-black text-sm tracking-tight group-hover:text-[#d4af37] transition-colors">{b.user?.name}</p>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{b.service?.name} • {b.booking_date ?? b.date} {b.start_time ?? b.time}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border border-white/5 ${statusClass[b.status as string] ?? ''}`}>{b.status}</span>
                </div>
              </div>
            ))}
            {recentBookings.length === 0 && (
              <div className="px-10 py-20 text-center">
                <p className="text-gray-600 font-black uppercase tracking-[0.3em] text-[10px]">Belum Ada Aktivitas Terdeteksi</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions & Analytics Placeholder */}
        <div className="space-y-8">
          <div className="glass-card !bg-gradient-to-br from-[#d4af37]/10 to-transparent !p-10 !rounded-[2.5rem] border-[#d4af37]/20">
            <h3 className="text-white font-black italic text-xl mb-6">Aksi Cepat</h3>
            <div className="space-y-4">
              <Link to={ROUTES.ADMIN_BARBERS.replace(':slug', slug)} className="flex items-center justify-between p-5 rounded-2xl bg-black/40 border border-white/5 text-gray-400 hover:text-white hover:border-[#d4af37]/40 transition-all group">
                <span className="text-xs font-black uppercase tracking-widest">Optimasi Tim</span>
                <ScissorsIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </Link>
              <Link to={ROUTES.ADMIN_SERVICES.replace(':slug', slug)} className="flex items-center justify-between p-5 rounded-2xl bg-black/40 border border-white/5 text-gray-400 hover:text-white hover:border-[#d4af37]/40 transition-all group">
                <span className="text-xs font-black uppercase tracking-widest">Update Layanan</span>
                <ChartBarIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="glass-card !p-10 !rounded-[2.5rem] border-white/5 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-[#d4af37]">
              <TagIcon className="w-8 h-8" />
            </div>
            <h4 className="text-white font-black italic text-lg">Promo Aktif</h4>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest leading-relaxed">3 Voucher Sedang Berjalan Di Circle Pelanggan</p>
            <Link to={ROUTES.ADMIN_VOUCHERS} className="btn-premium !py-3 !px-8 text-[9px]">Kelola</Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
