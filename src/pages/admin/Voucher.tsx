import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { PlusIcon, PencilIcon, TrashIcon } from '../../icons/indeks'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getAdminVouchers, adminCreateVoucher, adminUpdateVoucher, adminDeleteVoucher } from '../../api/voucher'
import type { Voucher } from '../../types/indeks'

import { truncateData } from '../../api/pemeliharaan'

export default function Vouchers() {
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Voucher | null>(null)
  const [form, setForm] = useState({ code: '', discount_type: 'percentage' as 'percentage' | 'fixed', discount_value: 0, min_purchase: 0, valid_from: '', valid_until: '', usage_limit: 0 })

  const handleTruncate = async () => {
    if (!window.confirm('PERINGATAN: Hapus SEMUA data voucher? Tindakan ini tidak dapat dibatalkan!')) return
    try {
      await truncateData('vouchers')
      toast.success('Semua data voucher telah dibersihkan')
      fetchData()
    } catch { toast.error('Gagal menghapus semua data') }
  }

  const fetchData = useCallback(async () => {
    try {
      const r = await getAdminVouchers()
      setVouchers(r.data.data ?? r.data)
    } catch { toast.error('Gagal memuat voucher') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const openAdd = () => { setEditing(null); setForm({ code: '', discount_type: 'percentage', discount_value: 0, min_purchase: 0, valid_from: '', valid_until: '', usage_limit: 0 }); setShowModal(true) }
  const openEdit = (v: Voucher) => { 
    setEditing(v); 
    setForm({ code: v.code ?? '', discount_type: v.discount_type ?? 'percentage', discount_value: v.discount_value ?? 0, min_purchase: v.min_purchase ?? 0, valid_from: v.valid_from ? v.valid_from.split('T')[0] : '', valid_until: v.valid_until ? v.valid_until.split('T')[0] : '', usage_limit: v.usage_limit ?? 0 }); 
    setShowModal(true) 
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editing) {
        await adminUpdateVoucher(editing.id, form)
        toast.success('Voucher berhasil diperbarui')
      } else {
        await adminCreateVoucher(form)
        toast.success('Voucher berhasil ditambahkan')
      }
      setShowModal(false)
      fetchData()
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } }
      toast.error(error.response?.data?.message ?? 'Gagal menyimpan')
    }
  }

  const handleDelete = (v: Voucher) => {
    if (!confirm(`Hapus voucher "${v.code}"?`)) return
    adminDeleteVoucher(v.id)
      .then(() => { toast.success('Voucher dihapus'); fetchData() })
      .catch(() => toast.error('Gagal menghapus'))
  }

  const toggleActive = (id: number, current: boolean) => {
    adminUpdateVoucher(id, { is_active: !current })
      .then(() => {
        setVouchers((prev) => prev.map(v => v.id === id ? { ...v, is_active: !v.is_active } : v))
        toast.success('Status voucher diubah')
      })
      .catch(() => toast.error('Gagal mengubah status'))
  }

  if (loading) return <AdminLayout title="Voucher" subtitle="Kelola kode promo & diskon"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></AdminLayout>

  return (
    <AdminLayout title="Voucher" subtitle="Kelola kode promo & diskon">
      <div className="flex justify-end gap-3 mb-8">
        <button onClick={handleTruncate} className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold hover:bg-red-500 hover:text-white transition-all">
          <TrashIcon className="w-4 h-4" /> Hapus Semua
        </button>
        <button onClick={openAdd} className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">
          <PlusIcon className="w-5 h-5" /> Tambah Voucher
        </button>
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
        {vouchers.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500 text-sm">Tidak ada voucher</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-gray-800 text-left text-xs uppercase text-gray-500">
                <th className="px-6 py-4">Kode</th>
                <th className="px-6 py-4 hidden sm:table-cell">Diskon</th>
                <th className="px-6 py-4 hidden md:table-cell">Tipe</th>
                <th className="px-6 py-4 hidden lg:table-cell">Pemakaian</th>
                <th className="px-6 py-4 hidden sm:table-cell">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr></thead>
              <tbody>
                {vouchers.map((v) => (
                  <tr key={v.id} className={`border-b border-gray-800/50 hover:bg-[#0f0f0f] ${!v.is_active ? 'opacity-60' : ''}`}>
                    <td className="px-6 py-4"><span className="font-mono font-bold text-[#d4af37] text-sm">{v.code}</span><p className="text-gray-600 text-xs mt-0.5">Min. Rp {(v.min_purchase ?? 0).toLocaleString('id-ID')}</p></td>
                    <td className="px-6 py-4 text-white font-bold text-sm">
                      {v.discount_type === 'percentage' ? `${v.discount_value}%` : `Rp ${(v.discount_value ?? 0).toLocaleString('id-ID')}`}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400 hidden md:table-cell">{v.discount_type === 'percentage' ? 'Persen' : 'Potongan Tetap'}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 hidden lg:table-cell">{v.used_count ?? 0}x</td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <button onClick={() => toggleActive(v.id, !!v.is_active)} className={`px-2 py-1 rounded-full text-xs font-medium ${v.is_active ? 'bg-green-500/10 text-green-400' : 'bg-gray-700 text-gray-400'}`}>
                        {v.is_active ? 'Aktif' : 'Nonaktif'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEdit(v)} className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"><PencilIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(v)} className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-white mb-4">{editing ? 'Edit Voucher' : 'Tambah Voucher'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <input type="text" placeholder="Kode voucher" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600 uppercase" />
              <div className="grid grid-cols-2 gap-4">
                <select value={form.discount_type} onChange={(e) => setForm({ ...form, discount_type: e.target.value as 'percentage' | 'fixed' })}
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white">
                  <option value="percentage">Persentase (%)</option>
                  <option value="fixed">Tetap (Rp)</option>
                </select>
                <input type="number" placeholder="Nilai diskon" value={form.discount_value} onChange={(e) => setForm({ ...form, discount_value: parseInt(e.target.value) || 0 })} required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              </div>
              <input type="number" placeholder="Min. pembelian" value={form.min_purchase} onChange={(e) => setForm({ ...form, min_purchase: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <div className="grid grid-cols-2 gap-4">
                <input type="date" value={form.valid_from} onChange={(e) => setForm({ ...form, valid_from: e.target.value })} required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white" />
                <input type="date" value={form.valid_until} onChange={(e) => setForm({ ...form, valid_until: e.target.value })} required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white" />
              </div>
              <input type="number" placeholder="Batas penggunaan (0 = tanpa batas)" value={form.usage_limit} onChange={(e) => setForm({ ...form, usage_limit: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 border border-gray-800 text-gray-400 rounded-xl hover:bg-gray-800 transition-colors">Batal</button>
                <button type="submit" className="flex-1 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
