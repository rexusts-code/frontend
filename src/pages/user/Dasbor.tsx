import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/indeks'
import { useAuth } from '../../hooks/indeks'
import { CalendarIcon, ClockIcon, UserIcon, Cog6ToothIcon, BellIcon, TicketIcon } from '@heroicons/react/24/outline'
import { UserLayout } from '../../components/layout/TataLetakPengguna'

import { useState, useEffect } from 'react'
import { getUserDashboard } from '../../api/dasbor'

export default function UserDashboard() {
  const { user } = useAuth()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUserDashboard().then(res => {
      setData(res.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const slug = user?.slug || 'default';
  const menuItems = [
    { icon: <CalendarIcon className="w-6 h-6" />, label: 'Reservasi', desc: 'Amankan sesi master Anda berikutnya', href: ROUTES.USER_BOOKING.replace(':slug', slug) },
    { icon: <ClockIcon className="w-6 h-6" />, label: 'Riwayat', desc: 'Tinjau transformasi masa lalu Anda', href: ROUTES.USER_HISTORY.replace(':slug', slug) },
    { icon: <TicketIcon className="w-6 h-6" />, label: 'Voucher', desc: 'Hadiah eksklusif untuk anggota elit', href: ROUTES.USER_DASHBOARD.replace(':slug', slug) },
  ]

  const stats = [
    { label: 'Total Sesi', value: data?.stats?.total_bookings || '0' },
    { label: 'Poin Gaya', value: ((data?.stats?.total_bookings || 0) * 25).toLocaleString('id-ID') },
    { label: 'Anggota Sejak', value: user?.created_at ? new Date(user.created_at).getFullYear().toString() : '2024' },
  ]

  if (loading) {
    return (
      <UserLayout activePath={ROUTES.USER_DASHBOARD.replace(':slug', slug)}>
        <div className="flex flex-col items-center justify-center py-40 space-y-6">
           <div className="w-16 h-16 border-4 border-[#d4af37]/10 border-t-[#d4af37] rounded-full animate-spin"></div>
           <p className="text-gray-600 font-black uppercase tracking-[0.4em] text-[10px]">Sinkronisasi Gaya Anda...</p>
        </div>
      </UserLayout>
    )
  }

  return (
    <UserLayout activePath={ROUTES.USER_DASHBOARD.replace(':slug', slug)}>
      <div className="space-y-16 relative">
        {/* Abstract Background Element */}
        {/* Dynamic Background Element */}
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-[0.05] z-0">
           <img src="https://images.unsplash.com/photo-1585747860019-8901a5c88014?w=1920&q=80" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

        {/* Welcome Section */}
        <div className="relative">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full">
                 <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
                 <span className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em]">Member Gold Elite</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-white italic tracking-tighter leading-[0.85]">
                SALAM, <br />
                <span className="gold-text-gradient uppercase">{user?.name?.split(' ')[0] || 'ARTISAN'}</span>
              </h1>
            </div>
            
            <div className="flex gap-6 overflow-x-auto pb-4 lg:pb-0 no-scrollbar">
              {stats.map((s, i) => (
                <div key={i} className="glass-card !bg-white/[0.03] border-white/5 !p-8 !rounded-[2rem] min-w-[160px] text-center group hover:border-[#d4af37]/30 transition-all">
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3 group-hover:text-[#d4af37] transition-colors">{s.label}</p>
                  <p className="text-white font-black italic text-3xl tracking-tighter">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Hub */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menuItems.map((item, i) => (
            <Link
              key={i}
              to={item.href}
              className="glass-card group hover:border-[#d4af37]/40 !p-12 !rounded-[3rem] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
              <div className="w-16 h-16 rounded-[2rem] bg-white/5 border border-white/5 flex items-center justify-center text-[#d4af37] mb-10 group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-500 shadow-xl">
                {item.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-4 italic tracking-tight group-hover:gold-text-gradient transition-all">{item.label}</h3>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">{item.desc}</p>
            </Link>
          ))}
        </div>

        {/* Featured Experience */}
        <div className="glass-card !p-0 !rounded-[4rem] border-white/10 overflow-hidden relative group">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 space-y-10 relative z-10 bg-gradient-to-r from-black to-transparent">
              <div className="space-y-4">
                <span className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.5em]">Pengalaman Selanjutnya</span>
                <h2 className="text-4xl font-black text-white italic tracking-tighter leading-none">MAHAKARYA <br /> MENANTI ANDA.</h2>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-md font-medium">
                Setiap kunjungan adalah kesempatan untuk mendefinisikan ulang gaya Anda. Nikmati layanan prioritas dan perawatan maestro kami yang tak tertandingi.
              </p>
              <Link to={ROUTES.USER_BOOKING.replace(':slug', slug)} className="btn-premium inline-block !px-12 !py-5 text-xs tracking-[0.2em]">
                RESERVASI SEKARANG
              </Link>
            </div>
            <div className="relative h-[400px] lg:h-auto overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200&q=80" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                alt="Luxury Experience"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black" />
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  )
}

