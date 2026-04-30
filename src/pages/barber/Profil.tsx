import { useState, useEffect } from 'react'
import { BarberLayout } from '../../components/layout/TataLetakTukangCukur'
import { useAuth } from '../../hooks/indeks'
import { UserIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { updateProfile } from '../../api/pengguna'
import { updateBarber, getBarbers } from '../../api/tukangCukur'

export default function BarberProfile() {
  const { user, fetchUser } = useAuth()
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    nickname: '',
    bio: '',
    specialty: '',
  })
  const [barberId, setBarberId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        phone: user.phone || '',
      }))
    }
  }, [user])

  useEffect(() => {
    const fetchBarberData = async () => {
      try {
        const r = await getBarbers()
        const me = r.data.find((b: any) => b.user_id === user?.id)
        if (me) {
          setBarberId(me.id)
          setFormData((prev) => ({
            ...prev,
            nickname: me.nickname || '',
            bio: me.bio || '',
            specialty: me.specialty || '',
          }))
        }
      } catch (err) {
        console.error(err)
      } finally {
        setFetching(false)
      }
    }
    if (user) fetchBarberData()
  }, [user])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      // Update User data
      await updateProfile({
        name: formData.name,
        phone: formData.phone,
      })

      // Update Barber data
      if (barberId) {
        await updateBarber(barberId, {
          nickname: formData.nickname,
          bio: formData.bio,
        } as any)
      }

      await fetchUser()
      toast.success('Profil berhasil diperbarui')
    } catch {
      toast.error('Gagal memperbarui profil')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return <BarberLayout title="Profil" subtitle="Memuat data..."><div className="py-20 text-center text-gray-500">Memuat profil...</div></BarberLayout>

  return (
    <BarberLayout title="Profil" subtitle="Kelola data pribadi">
      <div className="max-w-2xl">
        {/* Avatar */}
        <div className="flex items-center gap-5 mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#b8960c] flex items-center justify-center text-black font-black text-2xl shadow-xl shadow-[#d4af37]/20">
            {user?.name?.charAt(0) || 'B'}
          </div>
          <div>
            <h2 className="text-xl font-black italic text-white uppercase tracking-tight">{user?.name}</h2>
            <p className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.3em] mt-1">Barber Profesional</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Nama Lengkap</label>
              <div className="relative">
                <UserIcon className="w-5 h-5 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2" />
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-12 pr-4 py-4 bg-[#0a0a0a] border border-white/5 rounded-2xl focus:border-[#d4af37]/50 focus:outline-none text-white transition-all text-sm font-medium" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Nama Panggilan</label>
              <input type="text" value={formData.nickname} onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                className="w-full px-4 py-4 bg-[#0a0a0a] border border-white/5 rounded-2xl focus:border-[#d4af37]/50 focus:outline-none text-white transition-all text-sm font-medium" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Nomor Telepon</label>
            <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-4 bg-[#0a0a0a] border border-white/5 rounded-2xl focus:border-[#d4af37]/50 focus:outline-none text-white transition-all text-sm font-medium" />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Spesialisasi</label>
            <input type="text" value={formData.specialty} onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              className="w-full px-4 py-4 bg-[#0a0a0a] border border-white/5 rounded-2xl focus:border-[#d4af37]/50 focus:outline-none text-white transition-all text-sm font-medium" />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">Tentang Saya (Bio)</label>
            <textarea value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} rows={4}
              className="w-full px-4 py-4 bg-[#0a0a0a] border border-white/5 rounded-2xl focus:border-[#d4af37]/50 focus:outline-none text-white transition-all text-sm font-medium resize-none" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-black uppercase tracking-[0.2em] text-xs rounded-2xl hover:shadow-2xl hover:shadow-[#d4af37]/20 transition-all disabled:opacity-50 mt-4">
            {loading ? 'Memproses...' : 'Simpan Perubahan'}
          </button>
        </form>
      </div>
    </BarberLayout>
  )
}
