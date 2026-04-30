import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { BellIcon, CalendarIcon, GiftIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getNotifications, markAllAsRead } from '../../api/notifikasi'
import { useAuth } from '../../hooks/indeks'
import type { Notification } from '../../types/indeks'

export default function Notifications() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const activePath = ROUTES.USER_NOTIFICATIONS.replace(':slug', slug)
  const [notifs, setNotifs] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const unread = notifs.filter((n) => !n.is_read).length

  const fetchData = useCallback(async () => {
    try {
      const r = await getNotifications()
      setNotifs(r.data.data ?? r.data)
    } catch {
      toast.error('Gagal memuat notifikasi')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const handleMarkAllRead = () => {
    markAllAsRead()
      .then(() => {
        setNotifs((prev) => prev.map(n => ({ ...n, is_read: true })))
        toast.success('Semua notifikasi ditandai dibaca')
      })
      .catch(() => toast.error('Gagal menandai'))
  }

  if (loading) return <UserLayout activePath={activePath}><div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 flex items-center justify-center"><p className="text-gray-500">Memuat...</p></div></UserLayout>

  return (
    <UserLayout activePath={activePath}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Notifikasi</h1>
            <p className="text-gray-500">{unread} belum dibaca</p>
          </div>
          {unread > 0 && (
            <button onClick={handleMarkAllRead} className="text-sm text-[#d4af37] hover:underline">Tandai semua dibaca</button>
          )}
        </div>

        {notifs.length === 0 ? (
          <div className="bg-[#111] border border-gray-800 rounded-2xl px-6 py-8 text-center text-gray-500 text-sm">Tidak ada notifikasi</div>
        ) : (
          <div className="space-y-3">
            {notifs.map((n) => {
              const isRead = n.is_read
              return (
                <div key={n.id} className={`p-4 rounded-2xl border transition-colors ${isRead ? 'bg-[#111] border-gray-800 opacity-60' : 'bg-[#111] border-[#d4af37]/30 border-l-4 border-l-[#d4af37]'}`}>
                  <div className="flex gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      n.type === 'booking' ? 'bg-blue-500/10 text-blue-400' : 
                      n.type === 'payment_success' ? 'bg-green-500/10 text-green-400' :
                      n.type === 'payment_rejected' ? 'bg-red-500/10 text-red-400' :
                      'bg-green-500/10 text-green-400'
                    }`}>
                      {n.type === 'booking' ? <CalendarIcon className="w-5 h-5" /> : 
                       n.type === 'payment_success' ? <CheckCircleIcon className="w-5 h-5" /> :
                       n.type === 'payment_rejected' ? <XCircleIcon className="w-5 h-5" /> :
                       n.type === 'promo' ? <GiftIcon className="w-5 h-5" /> : 
                       <BellIcon className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="text-white font-medium text-sm">{n.title}</h3>
                      <p className="text-gray-400 text-sm mt-0.5">{n.message}</p>
                      <p className="text-gray-600 text-[10px] mt-2 font-bold uppercase tracking-wider">{n.created_at ? new Date(n.created_at).toLocaleString('id-ID') : '—'}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </UserLayout>
  )
}
