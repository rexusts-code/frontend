import { NavLink } from 'react-router-dom'
import { HomeIcon, CalendarIcon, UserIcon, BellIcon } from '../../icons/indeks'

const menuItems = [
  { name: 'Beranda', icon: HomeIcon, path: '/' },
  { name: 'Booking Saya', icon: CalendarIcon, path: '/user/bookings' },
  { name: 'Profil', icon: UserIcon, path: '/user/profile' },
  { name: 'Notifikasi', icon: BellIcon, path: '/user/notifications' },
]

interface UserMenuProps {
  variant?: 'sidebar' | 'bottom' | 'dropdown'
}

export function UserMenu({ variant = 'bottom' }: UserMenuProps) {
  if (variant === 'sidebar') {
    return (
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200">
        <nav className="mt-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                  isActive ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-500' : 'text-gray-600 hover:bg-gray-50'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    )
  }

  if (variant === 'dropdown') {
    return (
      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </div>
    )
  }

  // Bottom nav (mobile)
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-3 md:hidden z-50">
      {menuItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-xs ${
              isActive ? 'text-blue-600' : 'text-gray-500'
            }`
          }
        >
          <item.icon className="w-6 h-6" />
          {item.name}
        </NavLink>
      ))}
    </nav>
  )
}
