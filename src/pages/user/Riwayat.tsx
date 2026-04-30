import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { Link } from 'react-router-dom'
import { CalendarIcon, ClockIcon, UserIcon, ScissorsIcon } from '@heroicons/react/24/outline'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getBookings } from '../../api/pemesanan'
import { useAuth } from '../../hooks/indeks'
import type { Booking } from '../../types/indeks'

const statusBadge: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  completed: 'bg-green-500/10 text-green-400 border-green-500/20',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
}

export default function History() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const activePath = ROUTES.USER_HISTORY.replace(':slug', slug)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const r = await getBookings()
      setBookings(r.data.data ?? r.data)
    } catch {
      toast.error('Gagal memuat riwayat')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (loading) return (
    <UserLayout activePath={activePath}>
      <div className="max-w-4xl mx-auto px-6 py-20 flex flex-col items-center justify-center space-y-6">
        <div className="w-12 h-12 border-4 border-[#d4af37]/10 border-t-[#d4af37] rounded-full animate-spin"></div>
        <p className="text-gray-600 font-black uppercase tracking-[0.4em] text-[9px]">Menarik Arsip Transformasi...</p>
      </div>
    </UserLayout>
  )

  return (
    <UserLayout activePath={activePath}>
      <div className="max-w-4xl mx-auto px-6 py-12 relative">
        {/* Decorative Element */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#d4af37]/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="mb-16 space-y-4">
           <div className="h-0.5 w-12 bg-[#d4af37] mb-6"></div>
           <h1 className="text-5xl font-black text-white italic tracking-tighter">RIWAYAT <span className="gold-text-gradient">GAYA</span>.</h1>
           <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Tinjau Kembali Setiap Evolusi Penampilan Anda</p>
        </div>

        {bookings.length === 0 ? (
          <div className="glass-card !p-20 text-center border-white/5 !rounded-[3rem]">
             <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/5">
                <CalendarIcon className="w-10 h-10 text-gray-700" />
             </div>
             <p className="text-gray-600 font-black uppercase tracking-[0.3em] text-[10px]">Belum Ada Jejak Transformasi Ditemukan</p>
             <Link to={ROUTES.USER_BOOKING.replace(':slug', slug)} className="btn-premium inline-block mt-10 !px-10 !py-4 text-[9px]">Mulai Perjalanan Anda</Link>
          </div>
        ) : (
          <div className="space-y-8">
            {bookings.map((h) => (
              <div key={h.id} className="glass-card group !p-8 !rounded-[2.5rem] border-white/5 hover:border-[#d4af37]/30 transition-all duration-700 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/3 rounded-full blur-2xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                  <div className="flex items-center gap-8">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-500 shadow-2xl">
                      <ScissorsIcon className="w-8 h-8 text-[#d4af37] group-hover:text-black" />
                    </div>
                    <div>
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-2xl font-black text-white italic tracking-tight group-hover:text-[#d4af37] transition-colors">{h.service?.name ?? '—'}</h3>
                        {h.booking_code && (
                          <span className="text-[8px] font-black bg-white/5 text-gray-500 border border-white/10 px-3 py-1 rounded-full tracking-widest">#{h.booking_code}</span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-6 text-[9px] font-black uppercase tracking-widest text-gray-500">
                        <span className="flex items-center gap-2 group-hover:text-white transition-colors"><UserIcon className="w-3.5 h-3.5 text-[#d4af37]" />{h.barber?.name ?? '—'}</span>
                        <span className="flex items-center gap-2 group-hover:text-white transition-colors"><CalendarIcon className="w-3.5 h-3.5 text-[#d4af37]" />{new Date(h.booking_date || h.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                        <span className="flex items-center gap-2 group-hover:text-white transition-colors"><ClockIcon className="w-3.5 h-3.5 text-[#d4af37]" />{h.start_time ?? h.time} WIB</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between md:flex-col md:items-end gap-6 border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-8">
                    <span className={`px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest border ${statusBadge[h.status as string] ?? ''}`}>
                      {h.status === 'pending' ? 'Menunggu' : h.status === 'confirmed' ? 'Dikonfirmasi' : h.status === 'completed' ? 'Selesai' : h.status === 'cancelled' ? 'Dibatalkan' : h.status}
                    </span>
                    <Link 
                      to={ROUTES.USER_BOOKING_DETAIL.replace(':slug', slug).replace(':id', h.id.toString())} 
                      className="btn-premium !py-3 !px-8 text-[9px] !bg-white/5 !text-white hover:!bg-[#d4af37] hover:!text-black"
                    >
                      LIHAT DETAIL
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </UserLayout>
  )
}
