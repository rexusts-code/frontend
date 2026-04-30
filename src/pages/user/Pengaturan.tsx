import { useState } from 'react'
import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { BellIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { changePassword } from '../../api/pengguna'
import { useAuth } from '../../hooks/indeks'

export default function Settings() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifPromo, setNotifPromo] = useState(true)
  const [currentPass, setCurrentPass] = useState('')
  const [newPass, setNewPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')

  const handlePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPass !== confirmPass) { toast.error('Password baru tidak sama'); return }
    if (newPass.length < 8) { toast.error('Password minimal 8 karakter'); return }
    try {
      await changePassword({ current_password: currentPass, new_password: newPass, new_password_confirmation: confirmPass })
      toast.success('Password berhasil diubah')
      setCurrentPass(''); setNewPass(''); setConfirmPass('')
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message ?? 'Gagal mengubah password')
    }
  }

  return (
    <UserLayout activePath={ROUTES.USER_SETTINGS.replace(':slug', slug)}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Pengaturan</h1>
        <p className="text-gray-500 mb-8">Kelola akun & preferensi</p>

        {/* Notifications */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><BellIcon className="w-5 h-5 text-[#d4af37]" /> Notifikasi</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div><p className="text-white font-medium">Email Notifikasi</p><p className="text-gray-500 text-sm">Terima update booking via email</p></div>
              <button onClick={() => setNotifEmail(!notifEmail)} className={`w-12 h-6 rounded-full transition-colors ${notifEmail ? 'bg-[#d4af37]' : 'bg-gray-700'}`}>
                <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${notifEmail ? 'translate-x-6' : 'translate-x-0.5'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-white font-medium">Promo & Penawaran</p><p className="text-gray-500 text-sm">Terima info promo terbaru</p></div>
              <button onClick={() => setNotifPromo(!notifPromo)} className={`w-12 h-6 rounded-full transition-colors ${notifPromo ? 'bg-[#d4af37]' : 'bg-gray-700'}`}>
                <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${notifPromo ? 'translate-x-6' : 'translate-x-0.5'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Password */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2"><LockClosedIcon className="w-5 h-5 text-[#d4af37]" /> Keamanan</h2>
          <form onSubmit={handlePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Password Sekarang</label>
              <input type="password" value={currentPass} onChange={(e) => setCurrentPass(e.target.value)} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Password Baru</label>
              <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Konfirmasi Password Baru</label>
              <input type="password" value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} required
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white" />
            </div>
            <button type="submit" className="w-full py-3 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 transition-colors mt-2">Ubah Password</button>
          </form>
        </div>
      </div>
    </UserLayout>
  )
}
