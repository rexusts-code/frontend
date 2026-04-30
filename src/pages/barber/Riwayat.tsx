import { BarberLayout } from '../../components/layout/TataLetakTukangCukur'
import { ScissorsIcon, ClockIcon, CalendarIcon } from '@heroicons/react/24/outline'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getBookings } from '../../api/pemesanan'
import type { Booking } from '../../types/indeks'

export default function BarberHistory() {
  const [history, setHistory] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const r = await getBookings()
      const data = r.data.data ?? r.data
      setHistory(((data as Booking[]) ?? []).filter((b) => b.status === 'completed'))
    } catch {
      toast.error('Gagal memuat riwayat')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  if (loading) return <BarberLayout title="Riwayat" subtitle="Layanan yang sudah selesai"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></BarberLayout>

  return (
    <BarberLayout title="Riwayat" subtitle="Layanan yang sudah selesai">
      {history.length === 0 ? (
        <div className="bg-[#111] border border-gray-800 rounded-2xl px-6 py-8 text-center text-gray-500 text-sm">Belum ada riwayat layanan</div>
      ) : (
        <div className="space-y-4">
          {history.map((h) => (
            <div key={h.id} className="bg-[#111] border border-gray-800 rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <ScissorsIcon className="w-6 h-6 text-[#d4af37]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{h.service?.name ?? '—'}</h3>
                    <p className="text-gray-500 text-sm">{h.user?.name ?? '—'}</p>
                    <p className="text-gray-600 text-xs mt-1 flex items-center gap-1"><CalendarIcon className="w-3 h-3" />{h.booking_date} <ClockIcon className="w-3 h-3 ml-1" />{h.start_time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[#d4af37] font-bold">Rp {(h.price ?? 0).toLocaleString('id-ID')}</p>
                  <div className="flex items-center gap-0.5 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={`text-sm ${i < (h.rating ?? 0) ? 'text-[#d4af37]' : 'text-gray-700'}`}>★</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </BarberLayout>
  )
}
