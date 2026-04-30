import { useState } from 'react'
import { BellIcon } from '../../icons/indeks'

interface Notification {
  id: string
  title: string
  message: string
  type: 'booking' | 'payment' | 'promo' | 'system'
  isRead: boolean
  createdAt: string
}

interface UserNotifProps {
  notifications?: Notification[]
  onMarkAsRead?: (id: string) => void
  onMarkAllAsRead?: () => void
}

export function UserNotif({ notifications = [], onMarkAsRead, onMarkAllAsRead }: UserNotifProps) {
  const [selectedTab, setSelectedTab] = useState<'all' | 'unread'>('all')

  const typeIcons = {
    booking: '📅',
    payment: '💳',
    promo: '🎁',
    system: '🔔',
  }

  const filteredNotifications = selectedTab === 'unread'
    ? notifications.filter(n => !n.isRead)
    : notifications

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between p-6 border-b">
        <div className="flex items-center gap-3">
          <BellIcon className="w-6 h-6 text-gray-400" />
          <h2 className="text-xl font-bold text-gray-900">Notifikasi</h2>
          {notifications.some(n => !n.isRead) && (
            <span className="px-2 py-1 text-xs font-medium text-white bg-red-500 rounded-full">
              {notifications.filter(n => !n.isRead).length} baru
            </span>
          )}
        </div>
        {notifications.some(n => !n.isRead) && (
          <button
            onClick={onMarkAllAsRead}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Tandai semua dibaca
          </button>
        )}
      </div>

      <div className="flex border-b">
        <button
          onClick={() => setSelectedTab('all')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${selectedTab === 'all' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        >
          Semua
        </button>
        <button
          onClick={() => setSelectedTab('unread')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${selectedTab === 'unread' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        >
          Belum Dibaca
        </button>
      </div>

      <div className="divide-y max-h-96 overflow-auto">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <BellIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Belum ada notifikasi</p>
          </div>
        ) : (
          filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-4 hover:bg-gray-50 cursor-pointer ${!notif.isRead ? 'bg-blue-50' : ''}`}
              onClick={() => onMarkAsRead?.(notif.id)}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{typeIcons[notif.type]}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-medium ${!notif.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                      {notif.title}
                    </h3>
                    {!notif.isRead && <span className="w-2 h-2 bg-blue-600 rounded-full" />}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{notif.message}</p>
                  <p className="text-xs text-gray-400 mt-2">{notif.createdAt}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
