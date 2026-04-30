import { BarberLayout } from '../../components/layout/TataLetakTukangCukur'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/indeks'
import { 
  CalendarIcon, 
  ClockIcon, 
  CurrencyDollarIcon, 
  StarIcon, 
  ChartBarIcon, 
  UserIcon,
  HomeIcon,
  PhotoIcon
} from '../../icons/indeks'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getBookings } from '../../api/pemesanan'
import { useAuth } from '../../hooks/indeks'
import type { Booking } from '../../types/indeks'

export default function BarberDashboard() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const r = await getBookings()
      setBookings(r.data.data ?? r.data)
    } catch {
      toast.error('Gagal memuat booking')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const today = bookings.filter((b) => b.booking_date === new Date().toISOString().split('T')[0])
  const completed = bookings.filter((b) => b.status === 'completed')
  const todayBookings = bookings.length > 0 ? bookings.slice(0, 5) : []

  const navItems = [
    { icon: <CalendarIcon className="w-6 h-6" />, label: 'Jadwal', href: ROUTES.BARBER_SCHEDULE, color: 'text-blue-400' },
    { icon: <ClockIcon className="w-6 h-6" />, label: 'Booking', href: ROUTES.BARBER_BOOKINGS, color: 'text-green-400' },
    { icon: <ChartBarIcon className="w-6 h-6" />, label: 'Riwayat', href: ROUTES.BARBER_HISTORY, color: 'text-purple-400' },
    { icon: <CurrencyDollarIcon className="w-6 h-6" />, label: 'Earnings', href: ROUTES.BARBER_EARNINGS, color: 'text-[#d4af37]' },
    { icon: <PhotoIcon className="w-6 h-6" />, label: 'Portfolio', href: ROUTES.BARBER_PORTFOLIO, color: 'text-orange-400' },
    { icon: <StarIcon className="w-6 h-6" />, label: 'Ulasan', href: ROUTES.BARBER_REVIEWS, color: 'text-yellow-400' },
    { icon: <UserIcon className="w-6 h-6" />, label: 'Profil', href: ROUTES.BARBER_PROFILE, color: 'text-gray-400' },
  ]

  if (loading) return <BarberLayout title="Dashboard" subtitle="Ringkasan hari ini"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></BarberLayout>

  return (
    <BarberLayout title="Barber Pro Hub" subtitle="Ringkasan & Kendali Kerja">
      {/* Stats Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="glass-card !bg-white/[0.02] border-white/5 p-5">
           <div className="flex items-center gap-3 mb-2">
              <div className="text-blue-400/50"><CalendarIcon className="w-5 h-5" /></div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Hari Ini</p>
           </div>
           <p className="text-2xl font-black text-white">{today.length}</p>
        </div>
        <div className="glass-card !bg-white/[0.02] border-white/5 p-5">
           <div className="flex items-center gap-3 mb-2">
              <div className="text-green-400/50"><ClockIcon className="w-5 h-5" /></div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Selesai</p>
           </div>
           <p className="text-2xl font-black text-white">{completed.length}</p>
        </div>
        <div className="glass-card !bg-white/[0.02] border-white/5 p-5">
           <div className="flex items-center gap-3 mb-2">
              <div className="text-[#d4af37]/50"><CurrencyDollarIcon className="w-5 h-5" /></div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Penghasilan</p>
           </div>
           <p className="text-2xl font-black text-white">Rp {(bookings.reduce((s: number, b: Booking) => s + (b.price ?? 0), 0) / 1000).toFixed(0)}rb</p>
        </div>
        <div className="glass-card !bg-white/[0.02] border-white/5 p-5">
           <div className="flex items-center gap-3 mb-2">
              <div className="text-yellow-400/50"><StarIcon className="w-5 h-5" /></div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Rating</p>
           </div>
           <p className="text-2xl font-black text-white">{bookings.length > 0 ? (bookings.reduce((s: number, b: Booking) => s + (b.rating ?? 0), 0) / (bookings.filter((b) => b.rating).length || 1)).toFixed(1) : '5.0'}</p>
        </div>
      </div>

      {/* Navigation Hub */}
      <div className="mb-16">
        <h3 className="text-white font-black text-sm uppercase tracking-[0.4em] mb-8 border-l-4 border-[#d4af37] pl-4">Menu Utama</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {navItems.map((item, i) => (
            <Link key={i} to={item.href.replace(':slug', slug)}
              className="glass-card flex flex-col items-center justify-center text-center p-8 hover:border-[#d4af37] transition-all group active:scale-95 hover:shadow-[0_0_30px_-10px_rgba(212,175,55,0.3)]">
              <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${item.color} mb-6 group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-500 shadow-inner`}>
                {item.icon}
              </div>
              <p className="text-white font-black text-[10px] uppercase tracking-widest group-hover:text-[#d4af37] transition-colors">{item.label}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <h3 className="text-white font-bold">Booking Terbaru</h3>
          <Link to={ROUTES.BARBER_BOOKINGS} className="text-[#d4af37] text-sm hover:underline">Lihat Semua</Link>
        </div>
        <div className="divide-y divide-gray-800">
          {todayBookings.map((b) => (
            <div key={b.id} className="px-6 py-4 flex items-center justify-between hover:bg-[#0f0f0f]">
              <div>
                <p className="text-white font-medium">{b.user?.name}</p>
                <p className="text-gray-500 text-sm">{b.service?.name} • {b.start_time}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${b.status === 'completed' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>{b.status}</span>
            </div>
          ))}
          {todayBookings.length === 0 && <div className="px-6 py-8 text-center text-gray-500 text-sm">Belum ada booking</div>}
        </div>
      </div>
    </BarberLayout>
  )
}
