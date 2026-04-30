import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { useState, useEffect, useCallback } from 'react'
import { PlusIcon, TrashIcon, BanknotesIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { getIncomes, createManualIncome, deleteIncome } from '../../api/pendapatan'
import toast from 'react-hot-toast'

interface IncomeRecord {
  id: number
  amount: number
  description: string
  date: string
  type: 'manual' | 'automatic'
  payment?: {
    booking?: {
      booking_code: string
      user?: { name: string }
    }
  }
}

export default function Revenue() {
  const [incomes, setIncomes] = useState<IncomeRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [form, setForm] = useState({ amount: '', description: '', date: new Date().toISOString().split('T')[0] })
  const [submitting, setSubmitting] = useState(false)

  const fetchData = useCallback(async () => {
    try {
      const r = await getIncomes()
      setIncomes(r.data.data ?? r.data)
    } catch { toast.error('Gagal memuat data pendapatan') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await createManualIncome({ ...form, amount: Number(form.amount) })
      toast.success('Pendapatan manual berhasil dicatat')
      setShowAddModal(false)
      setForm({ amount: '', description: '', date: new Date().toISOString().split('T')[0] })
      fetchData()
    } catch { toast.error('Gagal menyimpan data') }
    finally { setSubmitting(false) }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus catatan pendapatan ini?')) return
    try {
      await deleteIncome(id)
      toast.success('Berhasil dihapus')
      fetchData()
    } catch { toast.error('Gagal menghapus') }
  }

  const handleExport = () => {
    window.open(`/api/admin/reports/export?report_type=income`, '_blank')
  }

  return (
    <AdminLayout title="Pendapatan" subtitle="Catatan keuangan otomatis dan manual">
      <div className="flex justify-between items-center mb-8">
        <div className="flex gap-4">
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] text-black font-bold rounded-xl hover:bg-[#b8960c] transition-all text-sm">
            <PlusIcon className="w-5 h-5" /> Input Manual
          </button>
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all text-sm">
            <ArrowDownTrayIcon className="w-5 h-5" /> Cetak PDF
          </button>
        </div>
        <div className="text-right">
          <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Total Keseluruhan</p>
          <p className="text-2xl font-black text-[#d4af37]">Rp {incomes.reduce((acc, curr) => acc + Number(curr.amount), 0).toLocaleString('id-ID')}</p>
        </div>
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead><tr className="border-b border-gray-800 text-left text-xs uppercase text-gray-500 font-black">
            <th className="px-6 py-4">Tanggal</th>
            <th className="px-6 py-4">Keterangan</th>
            <th className="px-6 py-4">Sumber</th>
            <th className="px-6 py-4">Nominal</th>
            <th className="px-6 py-4 text-right">Aksi</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-800/50">
            {incomes.map(i => (
              <tr key={i.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 text-sm text-white font-mono">{new Date(i.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                <td className="px-6 py-4">
                  <p className="text-white text-sm font-medium">{i.description}</p>
                  <p className="text-gray-500 text-[10px]">{i.type === 'automatic' ? 'Sistem Otomatis' : 'Input Manual'}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${i.type === 'automatic' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                    {i.payment?.booking?.user?.name || 'ADMIN'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-black text-[#d4af37]">Rp {Number(i.amount).toLocaleString('id-ID')}</td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleDelete(i.id)} className="p-2 text-gray-600 hover:text-red-500 transition-colors"><TrashIcon className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
            {incomes.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-20 text-center text-gray-500">Belum ada data pendapatan</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#111] border border-gray-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gradient-to-r from-[#d4af37]/10 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#d4af37] flex items-center justify-center text-black"><BanknotesIcon className="w-5 h-5" /></div>
                <h3 className="text-white font-black text-lg">Input Pendapatan</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-white">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase text-gray-500 font-bold mb-1.5 ml-1">Tanggal</label>
                <input type="date" required className="w-full bg-black border border-gray-800 rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none" 
                  value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-gray-500 font-bold mb-1.5 ml-1">Keterangan / Deskripsi</label>
                <input type="text" required placeholder="Contoh: Penjualan Pomade, Cukur Bayar di Tempat" className="w-full bg-black border border-gray-800 rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none" 
                  value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-gray-500 font-bold mb-1.5 ml-1">Nominal (Rp)</label>
                <input type="number" required placeholder="0" className="w-full bg-black border border-gray-800 rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none font-mono" 
                  value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
              </div>
              <button type="submit" disabled={submitting} className="w-full py-4 bg-[#d4af37] text-black font-black rounded-2xl hover:bg-[#b8960c] transition-all mt-4 disabled:opacity-50">
                {submitting ? 'Menyimpan...' : 'SIMPAN PENDAPATAN'}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
