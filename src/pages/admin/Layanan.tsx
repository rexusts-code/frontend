import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { PlusIcon, PencilIcon, TrashIcon } from '../../icons/indeks'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getAdminServices, adminCreateService, adminUpdateService, adminDeleteService } from '../../api/layanan'
import type { Service } from '../../types/indeks'

import { truncateData } from '../../api/pemeliharaan'

export default function Services() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)
  const [form, setForm] = useState({ name: '', description: '', price: 0, duration: 30 })

  const handleTruncate = async () => {
    if (!window.confirm('PERINGATAN: Hapus SEMUA data layanan? Tindakan ini tidak dapat dibatalkan!')) return
    try {
      await truncateData('services')
      toast.success('Semua data layanan telah dibersihkan')
      fetchData()
    } catch { toast.error('Gagal menghapus semua data') }
  }

  const fetchData = useCallback(async () => {
    try {
      const r = await getAdminServices()
      setServices(r.data.data ?? r.data)
    } catch { toast.error('Gagal memuat layanan') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const openAdd = () => { setEditing(null); setForm({ name: '', description: '', price: 0, duration: 30 }); setShowModal(true) }
  const openEdit = (s: Service) => { 
    setEditing(s); 
    setForm({ name: s.name ?? '', description: s.description ?? '', price: s.price ?? 0, duration: s.duration ?? 30 }); 
    setShowModal(true) 
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editing) {
        await adminUpdateService(editing.id, form)
        toast.success('Layanan berhasil diperbarui')
      } else {
        await adminCreateService(form)
        toast.success('Layanan berhasil ditambahkan')
      }
      setShowModal(false)
      fetchData()
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } }
      toast.error(error.response?.data?.message ?? 'Gagal menyimpan')
    }
  }

  const handleDelete = (s: Service) => {
    if (!confirm(`Hapus layanan "${s.name}"?`)) return
    adminDeleteService(s.id)
      .then(() => { toast.success('Layanan dihapus'); fetchData() })
      .catch(() => toast.error('Gagal menghapus'))
  }

  if (loading) return <AdminLayout title="Layanan" subtitle="Kelola menu & harga"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></AdminLayout>

  return (
    <AdminLayout title="Layanan" subtitle="Kelola menu & harga">
      <div className="flex justify-end gap-3 mb-8">
        <button onClick={handleTruncate} className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold hover:bg-red-500 hover:text-white transition-all">
          <TrashIcon className="w-4 h-4" /> Hapus Semua
        </button>
        <button onClick={openAdd} className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">
          <PlusIcon className="w-5 h-5" /> Tambah Layanan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.id} className="bg-[#111] border border-gray-800 rounded-2xl p-6 group hover:border-[#d4af37]/50 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]">
                <PlusIcon className="w-6 h-6 rotate-45" />
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(s)} className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"><PencilIcon className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(s)} className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"><TrashIcon className="w-4 h-4" /></button>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{s.name}</h3>
            <p className="text-gray-500 text-sm mb-6 line-clamp-2">{s.description}</p>
            <div className="flex items-center justify-between pt-4 border-t border-gray-800">
              <div className="flex items-center gap-1.5 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <span>{s.duration} Menit</span>
              </div>
              <span className="text-[#d4af37] font-bold">Rp {s.price?.toLocaleString('id-ID')}</span>
            </div>
          </div>
        ))}
        {services.length === 0 && (
          <div className="col-span-full py-20 text-center border border-dashed border-gray-800 rounded-2xl text-gray-500">Tidak ada layanan</div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-white mb-4">{editing ? 'Edit Layanan' : 'Tambah Layanan'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <input type="text" placeholder="Nama layanan" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <textarea placeholder="Deskripsi" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600 resize-none" />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" placeholder="Harga (Rp)" value={form.price} onChange={(e) => setForm({ ...form, price: parseInt(e.target.value) || 0 })} required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
                <input type="number" placeholder="Durasi (menit)" value={form.duration} onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) || 0 })} required
                  className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              </div>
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
