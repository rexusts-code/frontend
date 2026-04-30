import { useState } from 'react'
import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { useParams, useNavigate } from 'react-router-dom'
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../../hooks/indeks'
import toast from 'react-hot-toast'

export default function CancelBooking() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const { id } = useParams()
  const navigate = useNavigate()
  const [reason, setReason] = useState('')
  const [loading, setLoading] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  const handleCancel = async () => {
    if (!confirmed) { toast.error('Konfirmasi pembatalan terlebih dahulu'); return }
    setLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 1000))
      toast.success('Booking berhasil dibatalkan')
      navigate(ROUTES.USER_HISTORY.replace(':slug', slug))
    } catch {
      toast.error('Gagal membatalkan booking')
    } finally {
      setLoading(false)
    }
  }

  return (
    <UserLayout activePath={ROUTES.USER_HISTORY.replace(':slug', slug)}>
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-8">
        <div className="bg-[#111] border border-red-500/20 rounded-2xl overflow-hidden">
          {/* Warning header */}
          <div className="p-6 bg-red-500/5 border-b border-red-500/10 text-center">
            <ExclamationTriangleIcon className="w-16 h-16 text-red-400 mx-auto mb-3" />
            <h1 className="text-xl font-bold text-white">Batalkan Booking</h1>
            <p className="text-gray-400 text-sm mt-2">Booking #{id || '001'}</p>
          </div>

          {/* Details */}
          <div className="p-6 space-y-3">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Haircut — Andi Barber</span><span className="text-white">20 Apr 2026, 10:00</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Pembayaran</span><span className="text-green-400">Lunas — Rp 50.000</span></div>
            <div className="flex justify-between text-sm pt-2 border-t border-gray-800"><span className="text-gray-500">Refund</span><span className="text-[#d4af37] font-bold">Rp 50.000</span></div>
          </div>

          {/* Reason */}
          <div className="px-6 pb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">Alasan Pembatalan</label>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} placeholder="Ceritakan alasan pembatalan..."
              className="w-full px-4 py-3 bg-[#111] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600 transition-colors resize-none" />
          </div>

          {/* Confirm checkbox */}
          <div className="px-6 pb-6">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-gray-600 text-[#d4af37] focus:ring-[#d4af37] bg-[#111]" />
              <span className="text-sm text-gray-400">Saya mengerti bahwa pembatalan akan mengembalikan dana ke saldo/e-wallet dalam 1-3 hari kerja.</span>
            </label>
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-gray-800 flex gap-3">
            <button onClick={() => navigate(-1)} className="flex-1 py-3 border border-gray-700 text-white font-semibold rounded-xl hover:border-gray-600 transition-colors">Tidak Jadi</button>
            <button onClick={handleCancel} disabled={loading}
              className="flex-1 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-all disabled:opacity-50">
              {loading ? 'Membatalkan...' : 'Ya, Batalkan'}
            </button>
          </div>
        </div>
      </div>
    </UserLayout>
  )
}
