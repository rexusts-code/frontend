import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { EyeIcon, TrashIcon } from '../../icons/indeks'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getAdminBookings, getAdminBooking, updateBookingStatus, deleteAdminBooking } from '../../api/admin'
import type { Booking } from '../../types/indeks'
import { getFileUrl } from '../../utils/format'

import { truncateData } from '../../api/pemeliharaan'

const statusClass: Record<string, string> = { pending: 'bg-yellow-500/10 text-yellow-400', confirmed: 'bg-blue-500/10 text-blue-400', completed: 'bg-green-500/10 text-green-400', cancelled: 'bg-red-500/10 text-red-400' }

const statusOptions = ['pending', 'confirmed', 'completed', 'cancelled']

export default function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [detailModal, setDetailModal] = useState(false)
  const [detailData, setDetailData] = useState<Booking | null>(null)
  const [actionLoading, setActionLoading] = useState(false)
  const [showCancelInput, setShowCancelInput] = useState(false)
  const [cancelReasonInput, setCancelReasonInput] = useState('')

  const handleTruncate = async () => {
    if (!window.confirm('PERINGATAN: Hapus SEMUA data booking dan pembayaran? Tindakan ini tidak dapat dibatalkan!')) return
    try {
      await truncateData('bookings')
      toast.success('Semua data booking telah dibersihkan')
      fetchData()
    } catch { toast.error('Gagal menghapus semua data') }
  }

  const fetchData = useCallback(async () => {
    try {
      const r = await getAdminBookings()
      setBookings(r.data.data ?? r.data)
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } }
      toast.error(err?.response?.data?.message ?? 'Gagal memuat data booking')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const openDetail = async (b: Booking) => {
    try {
      const r = await getAdminBooking(b.id)
      setDetailData(r.data.data ?? r.data)
      setDetailModal(true)
    } catch { toast.error('Gagal memuat detail') }
  }

  const changeStatus = async (id: number, status: string, reason?: string) => {
    setActionLoading(true)
    try {
      await updateBookingStatus(id, status, reason)
      toast.success(`Status diubah ke ${status}`)
      if (detailData?.id === id) setDetailData({ ...detailData, status: status as Booking['status'], cancel_reason: reason })
      setShowCancelInput(false)
      setCancelReasonInput('')
      fetchData()
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } }
      toast.error(error.response?.data?.message ?? 'Gagal mengubah status')
    } finally { setActionLoading(false) }
  }

  const handleDelete = (b: Booking) => {
    if (!confirm(`Hapus booking "${b.user?.name}"?`)) return
    deleteAdminBooking(b.id)
      .then(() => { toast.success('Booking dihapus'); fetchData() })
      .catch(() => toast.error('Gagal menghapus'))
  }

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)

  if (loading) return <AdminLayout title="Booking" subtitle="Semua riwayat pemesanan"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></AdminLayout>

  return (
    <AdminLayout title="Booking" subtitle="Semua riwayat pemesanan">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
          {['all', ...statusOptions].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filter === s ? 'bg-[#d4af37] text-black' : 'bg-[#111] border border-gray-800 text-gray-400 hover:border-gray-700'}`}>
              {s === 'all' ? 'Semua' : s === 'pending' ? 'Menunggu' : s === 'confirmed' ? 'Dikonfirmasi' : s === 'completed' ? 'Selesai' : 'Dibatalkan'}
            </button>
          ))}
        </div>
        
        <button onClick={handleTruncate} className="flex items-center justify-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm font-bold hover:bg-red-500 hover:text-white transition-all whitespace-nowrap">
          <TrashIcon className="w-4 h-4" />
          Hapus Semua
        </button>
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500 text-sm">Tidak ada data booking</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-gray-800 text-left text-xs uppercase text-gray-500">
                <th className="px-6 py-4">Pelanggan</th>
                <th className="px-6 py-4 hidden sm:table-cell">Layanan</th>
                <th className="px-6 py-4">Waktu</th>
                <th className="px-6 py-4 hidden md:table-cell">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr></thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.id} className="border-b border-gray-800/50 hover:bg-[#0f0f0f]">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <p className="text-white font-medium text-sm">{b.user?.name}</p>
                        {b.booking_code && <span className="text-[10px] bg-gray-800 text-gray-500 px-1 rounded font-mono">#{b.booking_code}</span>}
                      </div>
                      <p className="text-gray-500 text-xs">{b.barber?.name}</p>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell text-sm text-gray-400">{b.service?.name}</td>
                    <td className="px-6 py-4"><p className="text-white text-sm font-mono">{b.booking_date ?? b.date}</p><p className="text-gray-600 text-xs">{b.start_time ?? b.time}</p></td>
                    <td className="px-6 py-4 hidden md:table-cell"><span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusClass[b.status as string] ?? ''}`}>
                      {b.status === 'pending' ? 'Menunggu' : b.status === 'confirmed' ? 'Dikonfirmasi' : b.status === 'completed' ? 'Selesai' : b.status === 'cancelled' ? 'Dibatalkan' : b.status}
                    </span></td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openDetail(b)} className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"><EyeIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(b)} className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {detailModal && detailData && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div><h3 className="text-xl font-bold text-white">Detail Booking</h3><p className="text-gray-500 text-sm">#{detailData.id}</p></div>
              <button onClick={() => setDetailModal(false)} className="text-gray-500 hover:text-white">✕</button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
              <div className="space-y-4">
                <div><p className="text-gray-500 text-xs uppercase font-bold mb-1">Pelanggan</p><p className="text-white font-medium">{detailData.user?.name}</p><p className="text-gray-400 text-sm">{detailData.user?.email}</p></div>
                <div><p className="text-gray-500 text-xs uppercase font-bold mb-1">Barber</p><p className="text-white font-medium">{detailData.barber?.name}</p></div>
                <div><p className="text-gray-500 text-xs uppercase font-bold mb-1">Layanan</p><p className="text-white font-medium">{detailData.service?.name}</p><p className="text-[#d4af37] font-mono text-sm">Rp {detailData.final_price?.toLocaleString('id-ID')}</p></div>
              </div>
              <div className="space-y-4">
                <div><p className="text-gray-500 text-xs uppercase font-bold mb-1">Tanggal</p><p className="text-white font-medium font-mono">
                  {new Date(detailData.booking_date ?? detailData.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p></div>
                <div><p className="text-gray-500 text-xs uppercase font-bold mb-1">Waktu</p><p className="text-white font-medium font-mono">{detailData.start_time ?? detailData.time} - {detailData.end_time ?? ''}</p></div>
                <div><p className="text-gray-500 text-xs uppercase font-bold mb-1">Status</p><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusClass[detailData.status as string] ?? ''}`}>
                  {detailData.status === 'pending' ? 'Menunggu' : detailData.status === 'confirmed' ? 'Dikonfirmasi' : detailData.status === 'completed' ? 'Selesai' : detailData.status === 'cancelled' ? 'Dibatalkan' : detailData.status}
                </span></div>
              </div>
            </div>

            {detailData.payment && (
              <div className="bg-black/40 p-4 rounded-xl border border-gray-800 mb-6">
                <p className="text-[#d4af37] text-xs uppercase font-bold mb-3 tracking-widest">Informasi Pembayaran</p>
                <div className="flex gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Metode:</span>
                      <span className="text-white uppercase font-medium">{detailData.payment.payment_method}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Status:</span>
                      <span className="text-white uppercase font-medium">{detailData.payment.status}</span>
                    </div>
                    <div className="flex justify-between text-xs border-t border-gray-800 pt-2">
                      <span className="text-gray-500">Total:</span>
                      <span className="text-white font-bold">Rp {detailData.payment.amount?.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                  {detailData.payment.payment_proof && (
                    <div className="w-32 h-32 bg-gray-900 rounded-lg overflow-hidden border border-gray-800 group relative">
                      <img 
                        src={getFileUrl(detailData.payment.payment_proof)} 
                        alt="Bukti" 
                        className="w-full h-full object-cover cursor-pointer hover:scale-110 transition-transform" 
                        onClick={() => detailData.payment?.payment_proof && window.open(getFileUrl(detailData.payment.payment_proof), '_blank')}
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity pointer-events-none">
                        <span className="text-[10px] text-white font-bold uppercase">Klik Zoom</span>
                      </div>
                    </div>
                  )}
                </div>

                {detailData.payment.refund_account_number && (
                  <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <p className="text-red-400 text-[10px] uppercase font-bold mb-2 tracking-widest">Informasi Refund Pelanggan</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div><p className="text-gray-500">Bank:</p><p className="text-white">{detailData.payment.refund_bank_name}</p></div>
                      <div><p className="text-gray-500">Nomor:</p><p className="text-white font-mono">{detailData.payment.refund_account_number}</p></div>
                      <div className="col-span-2"><p className="text-gray-500">Atas Nama:</p><p className="text-white">{detailData.payment.refund_account_name}</p></div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="border-t border-gray-800 pt-6">
              <div className="flex justify-between items-center mb-4">
                <p className="text-white font-bold">Ubah Status</p>
                {showCancelInput && (
                  <button onClick={() => setShowCancelInput(false)} className="text-gray-500 text-xs hover:text-white">Batal</button>
                )}
              </div>

              {showCancelInput ? (
                <div className="space-y-3">
                  <textarea
                    className="w-full bg-black border border-gray-800 rounded-xl p-3 text-sm text-white focus:border-red-500/50 focus:outline-none min-h-[80px]"
                    placeholder="Tulis alasan pembatalan di sini..."
                    value={cancelReasonInput}
                    onChange={(e) => setCancelReasonInput(e.target.value)}
                  />
                  <button
                    disabled={actionLoading || !cancelReasonInput.trim()}
                    onClick={() => changeStatus(detailData.id, 'cancelled', cancelReasonInput)}
                    className="w-full py-2.5 bg-red-500 text-white font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-red-600 transition-colors disabled:opacity-50"
                  >
                    Konfirmasi Pembatalan
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {statusOptions.map(s => (
                    <button key={s} disabled={actionLoading || detailData.status === s} 
                      onClick={() => {
                        if (s === 'cancelled') {
                          setShowCancelInput(true)
                        } else {
                          changeStatus(detailData.id, s)
                        }
                      }}
                      className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${detailData.status === s ? 'bg-gray-800 text-gray-500 border border-transparent' : 'border border-gray-800 text-gray-400 hover:text-white hover:border-gray-600'}`}>
                      {s === 'pending' ? 'Menunggu' : s === 'confirmed' ? 'Konfirmasi' : s === 'completed' ? 'Selesai' : 'Batalkan'}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
