import { BarberLayout } from '../../components/layout/TataLetakTukangCukur'
import { CheckIcon, XMarkIcon, ClockIcon } from '@heroicons/react/24/outline'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getBookings, updateBooking } from '../../api/pemesanan'
import type { Booking } from '../../types/indeks'

const statusClass: Record<string, string> = { pending: 'bg-yellow-500/10 text-yellow-400', confirmed: 'bg-blue-500/10 text-blue-400', completed: 'bg-green-500/10 text-green-400', cancelled: 'bg-red-500/10 text-red-400' }

export default function MyBookings() {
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

  const handleAction = (id: number, action: 'confirm' | 'cancel') => {
    updateBooking(id, { status: action === 'confirm' ? 'confirmed' : 'cancelled' })
      .then(() => {
        setBookings((prev) => prev.map(b => b.id === id ? { ...b, status: action === 'confirm' ? 'confirmed' : 'cancelled' } : b))
        toast.success(action === 'confirm' ? 'Booking dikonfirmasi' : 'Booking dibatalkan')
      })
      .catch(() => toast.error('Gagal mengubah status'))
  }

  if (loading) return <BarberLayout title="Booking Saya" subtitle="Kelola booking yang masuk"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></BarberLayout>

  return (
    <BarberLayout title="Booking Saya" subtitle="Kelola booking yang masuk">
      {bookings.length === 0 ? (
        <div className="bg-[#111] border border-gray-800 rounded-2xl px-6 py-8 text-center text-gray-500 text-sm">Tidak ada booking</div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="bg-[#111] border border-gray-800 rounded-2xl p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#b8960c]/10 flex items-center justify-center text-lg font-bold text-[#d4af37] flex-shrink-0">{(b.user?.name ?? '?').charAt(0)}</div>
                  <div>
                    <h3 className="font-bold text-white">{b.user?.name ?? '—'}</h3>
                    <p className="text-gray-500 text-sm">{b.service?.name ?? '—'}</p>
                    <p className="text-gray-600 text-xs mt-1 flex items-center gap-1"><ClockIcon className="w-3 h-3" />{b.booking_date} pukul {b.start_time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusClass[b.status as string] ?? ''}`}>{b.status}</span>
                  {b.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleAction(b.id, 'confirm')} className="p-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all"><CheckIcon className="w-4 h-4" /></button>
                      <button onClick={() => handleAction(b.id, 'cancel')} className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"><XMarkIcon className="w-4 h-4" /></button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </BarberLayout>
  )
}
