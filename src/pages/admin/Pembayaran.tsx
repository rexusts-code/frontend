import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getAdminPayments, adminConfirmPayment, adminRejectPayment, adminRefundPayment } from '../../api/pembayaran'
import type { Payment } from '../../types/indeks'
import { getFileUrl } from '../../utils/format'

const statusClass: Record<string, string> = { paid: 'bg-green-500/10 text-green-400', pending: 'bg-yellow-500/10 text-yellow-400', failed: 'bg-red-500/10 text-red-400', refunded: 'bg-gray-500/10 text-gray-400' }

export default function Payments() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [actionLoading, setActionLoading] = useState<number | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const r = await getAdminPayments()
      setPayments(r.data.data ?? r.data)
    } catch { toast.error('Gagal memuat pembayaran') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const handleAction = async (id: number, action: 'confirm' | 'reject' | 'refund') => {
    setActionLoading(id)
    try {
      if (action === 'confirm') await adminConfirmPayment(id)
      else if (action === 'reject') await adminRejectPayment(id)
      else await adminRefundPayment(id)
      toast.success(`Pembayaran berhasil di-${action === 'confirm' ? 'konfirmasi' : action === 'reject' ? 'tolak' : 'refund'}`)
      fetchData()
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } }
      toast.error(error.response?.data?.message ?? `Gagal ${action}`)
    } finally { setActionLoading(null) }
  }

  const filtered = filter === 'all' ? payments : payments.filter(p => p.status === filter)

  if (loading) return <AdminLayout title="Pembayaran" subtitle="Kelola semua transaksi"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></AdminLayout>

  return (
    <AdminLayout title="Pembayaran" subtitle="Kelola semua transaksi">
      <div className="flex gap-2 mb-6 flex-wrap">
        {['all', 'paid', 'pending', 'failed', 'refunded'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f ? 'bg-[#d4af37] text-black' : 'bg-[#111] border border-gray-800 text-gray-400 hover:border-gray-700'}`}>
            {f === 'all' ? 'Semua' : f === 'paid' ? 'Lunas' : f === 'pending' ? 'Menunggu' : f === 'failed' ? 'Gagal' : 'Dikembalikan'}
          </button>
        ))}
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500 text-sm">Tidak ada data pembayaran</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-gray-800 text-left text-xs uppercase text-gray-500">
                <th className="px-6 py-4">Pelanggan</th>
                <th className="px-6 py-4">ID Transaksi</th>
                <th className="px-6 py-4 hidden sm:table-cell">Metode</th>
                <th className="px-6 py-4">Jumlah</th>
                <th className="px-6 py-4 hidden md:table-cell">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr></thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-gray-800/50 hover:bg-[#0f0f0f]">
                    <td className="px-6 py-4">
                      <p className="text-white font-medium text-sm">{p.booking?.user?.name || '—'}</p>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-[#d4af37]">{p.payment_id || `TRX-${p.id}`}</td>
                    <td className="px-6 py-4 hidden sm:table-cell text-sm text-gray-400 uppercase">
                      <div>
                        {p.payment_method}
                        {p.payment_proof && (
                          <a 
                            href={getFileUrl(p.payment_proof)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block text-[10px] text-[#d4af37] hover:underline normal-case mt-1 font-bold"
                          >
                            Lihat Bukti
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-white text-sm">Rp {p.amount?.toLocaleString('id-ID')}</td>
                    <td className="px-6 py-4 hidden md:table-cell"><span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusClass[p.status as string] ?? ''}`}>
                      {p.status === 'paid' ? 'Lunas' : p.status === 'pending' ? 'Menunggu' : p.status === 'failed' ? 'Gagal' : p.status === 'refunded' ? 'Dikembalikan' : p.status}
                    </span></td>
                    <td className="px-6 py-4 text-right">
                      {p.status === 'pending' && (
                        <div className="flex justify-end gap-2">
                          <button disabled={actionLoading === p.id} onClick={() => handleAction(p.id, 'confirm')}
                            className="px-3 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded-lg hover:bg-green-500 hover:text-white transition-colors">Terima</button>
                          <button disabled={actionLoading === p.id} onClick={() => handleAction(p.id, 'reject')}
                            className="px-3 py-1 bg-red-500/10 text-red-500 text-xs font-bold rounded-lg hover:bg-red-500 hover:text-white transition-colors">Tolak</button>
                        </div>
                      )}
                      {p.status === 'paid' && (
                        <button disabled={actionLoading === p.id} onClick={() => handleAction(p.id, 'refund')}
                          className="px-3 py-1 bg-gray-800 text-gray-400 text-xs font-bold rounded-lg hover:bg-white hover:text-black transition-colors">Refund</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
