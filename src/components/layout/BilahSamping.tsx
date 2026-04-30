import React, { useState } from 'react'

interface MenuSidebar {
  label: string
  href: string
  ikon?: React.ReactNode
  aktif?: boolean
  anak?: MenuSidebar[]
}

interface SidebarProps {
  menu: MenuSidebar[]
  logo?: React.ReactNode
  lebar?: 'kecil' | 'sedang' | 'besar'
  bisaDitutup?: boolean
  className?: string
}

export const Sidebar: React.FC<SidebarProps> = ({
  menu,
  logo,
  lebar = 'sedang',
  bisaDitutup = true,
  className = '',
}) => {
  const [menuDibuka, setMenuDibuka] = useState<Record<string, boolean>>({})
  const [sidebarTertutup, setSidebarTertutup] = useState(false)

  const gayaLebar = {
    kecil: 'w-16',
    sedang: 'w-64',
    besar: 'w-72',
  }

  const toggleMenu = (label: string) => {
    setMenuDibuka((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  if (sidebarTertutup && bisaDitutup) {
    return (
      <button
        onClick={() => setSidebarTertutup(false)}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-50 p-2 bg-blue-600 text-white rounded-lg shadow-lg"
      >
        →
      </button>
    )
  }

  return (
    <aside
      className={`${gayaLebar[lebar]} bg-white border-r h-screen overflow-y-auto transition-all ${className}`}
    >
      {/* Header dengan Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b">
        {logo && <div className="flex-shrink-0">{logo}</div>}
        {bisaDitutup && (
          <button
            onClick={() => setSidebarTertutup(true)}
            className="text-gray-400 hover:text-gray-600"
          >
            ←
          </button>
        )}
      </div>

      {/* Menu Items */}
      <nav className="p-4 space-y-1">
        {menu.map((item) => (
          <div key={item.href}>
            <a
              href={item.href}
              onClick={(e) => {
                if (item.anak?.length) {
                  e.preventDefault()
                  toggleMenu(item.label)
                }
              }}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                item.aktif
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {item.ikon && <span className="flex-shrink-0">{item.ikon}</span>}
              {!sidebarTertutup && lebar !== 'kecil' && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.anak?.length && (
                    <span>{menuDibuka[item.label] ? '▼' : '▶'}</span>
                  )}
                </>
              )}
            </a>

            {/* Submenu */}
            {item.anak?.length && menuDibuka[item.label] && (
              <div className="ml-4 mt-1 space-y-1">
                {item.anak.map((subItem) => (
                  <a
                    key={subItem.href}
                    href={subItem.href}
                    className={`block px-3 py-2 rounded-lg text-sm ${
                      subItem.aktif
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {subItem.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}
