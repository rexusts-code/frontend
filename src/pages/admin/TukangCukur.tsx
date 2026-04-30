import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { PlusIcon, PencilIcon, TrashIcon } from '../../icons/indeks'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getAdminBarbers, adminCreateBarber, adminUpdateBarber, adminDeleteBarber } from '../../api/tukangCukur'
import { uploadImage } from '../../api/unggah'
import type { Barber } from '../../types/indeks'
import { getFileUrl } from '../../utils/format'

import { truncateData } from '../../api/pemeliharaan'

export default function Barbers() {
  const [barbers, setBarbers] = useState<Barber[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Barber | null>(null)
  const [form, setForm] = useState({ name: '', email: '', nickname: '', bio: '', experience: 0, image: '' })

  const handleTruncate = async () => {
    if (!window.confirm('PERINGATAN: Hapus SEMUA data barber? Tindakan ini tidak dapat dibatalkan!')) return
    try {
      await truncateData('barbers')
      toast.success('Semua data barber telah dibersihkan')
      fetchData()
    } catch { toast.error('Gagal menghapus semua data') }
  }

  const fetchData = useCallback(async () => {
    try {
      const r = await getAdminBarbers()
      setBarbers(r.data.data ?? r.data)
    } catch { toast.error('Gagal memuat barber') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const openAdd = () => { setEditing(null); setForm({ name: '', email: '', nickname: '', bio: '', experience: 0, image: '' }); setShowModal(true) }
  const openEdit = (b: Barber) => { 
    setEditing(b); 
    setForm({ name: b.user?.name ?? '', email: b.user?.email ?? '', nickname: b.nickname ?? '', bio: b.bio ?? '', experience: b.experience ?? 0, image: b.image ?? '' }); 
    setShowModal(true) 
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editing) {
        await adminUpdateBarber(editing.id, form)
        toast.success('Barber berhasil diperbarui')
      } else {
        await adminCreateBarber(form)
        toast.success('Barber berhasil ditambahkan')
      }
      setShowModal(false)
      fetchData()
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } }
      toast.error(error.response?.data?.message ?? 'Gagal menyimpan')
    }
  }

  const handleDelete = (b: Barber) => {
    if (!confirm(`Hapus barber "${b.user?.name ?? b.name}"?`)) return
    adminDeleteBarber(b.id)
      .then(() => { toast.success('Barber dihapus'); fetchData() })
      .catch(() => toast.error('Gagal menghapus'))
  }

  const toggleActive = (id: number, current: boolean) => {
    adminUpdateBarber(id, { is_available: !current })
      .then(() => {
        setBarbers((prev) => prev.map(b => b.id === id ? { ...b, is_available: !b.is_available } : b))
        toast.success('Status barber diubah')
      })
      .catch(() => toast.error('Gagal mengubah status'))
  }

  if (loading) return <AdminLayout title="Barber" subtitle="Kelola barber & komisi"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></AdminLayout>

  return (
    <AdminLayout title="Barber" subtitle="Kelola barber & komisi">
      <div className="flex justify-end gap-3 mb-8">
        <button onClick={handleTruncate} className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold hover:bg-red-500 hover:text-white transition-all">
          <TrashIcon className="w-4 h-4" /> Hapus Semua
        </button>
        <button onClick={openAdd} className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">
          <PlusIcon className="w-5 h-5" /> Tambah Barber
        </button>
      </div>

      {barbers.length === 0 ? (
        <div className="bg-[#111] border border-gray-800 rounded-2xl px-6 py-8 text-center text-gray-500 text-sm">Tidak ada barber</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {barbers.map((b) => (
            <div key={b.id} className={`bg-[#111] border rounded-2xl p-5 ${b.is_available ? 'border-gray-800' : 'border-gray-800 opacity-60'}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {b.image ? (
                    <img src={getFileUrl(b.image)} alt={b.name} className="w-12 h-12 rounded-full object-cover border border-gray-800" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#b8960c]/10 flex items-center justify-center text-xl">✂</div>
                  )}
                  <div>
                    <h3 className="font-bold text-white">{b.user?.name ?? b.name}</h3>
                    <p className="text-gray-500 text-sm">{b.nickname ?? '—'}</p>
                  </div>
                </div>
                <button onClick={() => toggleActive(b.id, !!b.is_available)} className={`px-2 py-1 rounded-full text-xs font-medium ${b.is_available ? 'bg-green-500/10 text-green-400' : 'bg-gray-700 text-gray-400'}`}>
                  {b.is_available ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div><p className="text-white font-bold">{b.total_cuts ?? 0}</p><p className="text-gray-600 text-xs">Total Potongan</p></div>
                <div><p className="text-white font-bold">⭐ {b.rating ?? '—'}</p><p className="text-gray-600 text-xs">Rating</p></div>
                <div><p className="text-[#d4af37] font-bold">{b.commission ?? 0}%</p><p className="text-gray-600 text-xs">Komisi</p></div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-800">
                <button onClick={() => openEdit(b)} className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-gray-800 text-sm text-gray-400 hover:text-white hover:border-gray-700 transition-colors"><PencilIcon className="w-4 h-4" /> Ubah</button>
                <button onClick={() => handleDelete(b)} className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-gray-800 text-sm text-gray-400 hover:text-red-400 hover:border-red-500/30 transition-colors"><TrashIcon className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-white mb-4">{editing ? 'Edit Barber' : 'Tambah Barber'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <input type="text" placeholder="Nama" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <input type="text" placeholder="Nickname / Panggilan" value={form.nickname} onChange={(e) => setForm({ ...form, nickname: e.target.value })} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <input type="number" placeholder="Pengalaman (tahun)" value={form.experience} onChange={(e) => setForm({ ...form, experience: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
               <textarea placeholder="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600 resize-none" />
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Foto Barber</label>
                <div className="flex items-center gap-4">
                  {form.image && (
                    <img src={getFileUrl(form.image)} alt="Preview" className="w-16 h-16 rounded-xl object-cover border border-gray-800" />
                  )}
                  <input type="file" accept="image/*" onChange={async (e) => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    try {
                      toast.loading('Mengunggah foto...', { id: 'upload' })
                      const r = await uploadImage(file)
                      setForm({ ...form, image: r.data.path })
                      toast.success('Foto berhasil diunggah', { id: 'upload' })
                    } catch {
                      toast.error('Gagal mengunggah foto', { id: 'upload' })
                    }
                  }} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#0a0a0a] file:text-[#d4af37] file:hover:bg-gray-800 file:cursor-pointer" />
                </div>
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
