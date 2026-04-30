import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { PlusIcon, PencilIcon, TrashIcon, MagnifyingGlassIcon } from '../../icons/indeks'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getUsers, createUser, updateUser, deleteUser } from '../../api/admin'
import type { User } from '../../types/indeks'

const roleBadge: Record<string, string> = { user: 'bg-blue-500/10 text-blue-400', admin: 'bg-purple-500/10 text-purple-400', barber: 'bg-[#d4af37]/10 text-[#d4af37]' }

export default function Users() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<User | null>(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'user' })

  const fetchData = useCallback(async () => {
    try {
      const r = await getUsers()
      setUsers(r.data.data ?? r.data)
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } }
      toast.error(err?.response?.data?.message ?? 'Gagal memuat data pengguna')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const openAdd = () => { setEditing(null); setForm({ name: '', email: '', phone: '', password: '', role: 'user' }); setShowModal(true) }
  const openEdit = (u: User) => { 
    setEditing(u); 
    setForm({ name: u.name ?? '', email: u.email ?? '', phone: u.phone ?? '', password: '', role: u.role ?? 'user' }); 
    setShowModal(true) 
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editing) {
        const payload: Partial<User> & { password?: string } = { ...form, role: form.role as User['role'] }
        if (!payload.password) delete payload.password
        await updateUser(editing.id, payload)
        toast.success('User berhasil diperbarui')
      } else {
        await createUser({ ...form, role: form.role as User['role'] })
        toast.success('User berhasil ditambahkan')
      }
      setShowModal(false)
      fetchData()
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } }
      toast.error(error.response?.data?.message ?? 'Gagal menyimpan')
    }
  }

  const handleDelete = (u: User) => {
    if (!confirm(`Hapus user "${u.name}"?`)) return
    deleteUser(u.id)
      .then(() => { toast.success('User dihapus'); fetchData() })
      .catch(() => toast.error('Gagal menghapus'))
  }

  const filtered = users.filter((u) =>
    (u.name ?? '').toLowerCase().includes(search.toLowerCase()) ||
    (u.email ?? '').toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <AdminLayout title="Pengguna" subtitle="Kelola semua user">
        <div className="flex items-center justify-center py-20">
          <p className="text-gray-500">Memuat...</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title="Pengguna" subtitle="Kelola semua user">
      {/* Search + Add */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-600 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Cari pengguna..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#111] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600 transition-colors" />
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">
          <PlusIcon className="w-5 h-5" /> Tambah
        </button>
      </div>

      {/* Table */}
      <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500 text-sm">Tidak ada data pengguna</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-gray-800 text-left text-xs uppercase text-gray-500">
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4 hidden md:table-cell">Email</th>
                <th className="px-6 py-4 hidden sm:table-cell">Role</th>
                <th className="px-6 py-4 hidden lg:table-cell">Bergabung</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr></thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id} className="border-b border-gray-800/50 hover:bg-[#0f0f0f]">
                    <td className="px-6 py-4"><p className="text-white font-medium text-sm">{u.name}</p><p className="text-gray-500 text-xs sm:hidden">{u.email}</p></td>
                    <td className="px-6 py-4 text-sm text-gray-400 hidden md:table-cell">{u.email}</td>
                    <td className="px-6 py-4 hidden sm:table-cell"><span className={`px-2 py-1 rounded-full text-xs font-medium ${roleBadge[u.role] ?? ''}`}>{u.role}</span></td>
                    <td className="px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">{u.created_at ? new Date(u.created_at).toLocaleDateString('id-ID') : '—'}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEdit(u)} className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"><PencilIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(u)} className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"><TrashIcon className="w-4 h-4" /></button>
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
            <h3 className="text-lg font-bold text-white mb-4">{editing ? 'Edit User' : 'Tambah User'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <input type="text" placeholder="Nama" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <input type="text" placeholder="Nomor Telepon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <input type="password" placeholder={editing ? 'Kosongkan jika tidak diubah' : 'Password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required={!editing}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600" />
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white">
                <option value="user">Pengguna</option>
                <option value="barber">Barber</option>
                <option value="admin">Admin</option>
              </select>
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
