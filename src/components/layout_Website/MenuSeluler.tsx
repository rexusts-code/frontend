import React, { useState } from 'react'

interface TautanMenu {
  label: string
  href: string
  aktif?: boolean
  anak?: TautanMenu[]
}

interface MenuMobileProps {
  tautan: TautanMenu[]
  logo?: React.ReactNode
  className?: string
}

export const MobileMenu: React.FC<MenuMobileProps> = ({
  tautan,
  logo,
  className = '',
}) => {
  const [terbuka, setTerbuka] = useState(false)
  const [submenuTerbuka, setSubmenuTerbuka] = useState<Record<string, boolean>>({})

  const toggleSubmenu = (label: string) => {
    setSubmenuTerbuka((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  return (
    <nav className={`lg:hidden ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 bg-white border-b">
        {logo && <div className="flex-shrink-0">{logo}</div>}
        <button
          onClick={() => setTerbuka(!terbuka)}
          className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          aria-label="Buka menu"
        >
          {terbuka ? '✕' : '☰'}
        </button>
      </div>

      {/* Menu Drawer */}
      {terbuka && (
        <div className="lg:hidden bg-white border-b max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-2 space-y-1">
            {tautan.map((tautan) => (
              <div key={tautan.href}>
                <a
                  href={tautan.href}
                  onClick={(e) => {
                    if (tautan.anak?.length) {
                      e.preventDefault()
                      toggleSubmenu(tautan.label)
                    }
                  }}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium ${
                    tautan.aktif
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{tautan.label}</span>
                  {tautan.anak?.length && (
                    <span className="text-gray-400">
                      {submenuTerbuka[tautan.label] ? '▼' : '▶'}
                    </span>
                  )}
                </a>

                {/* Submenu */}
                {tautan.anak?.length && submenuTerbuka[tautan.label] && (
                  <div className="ml-4 mt-1 space-y-1">
                    {tautan.anak.map((anak) => (
                      <a
                        key={anak.href}
                        href={anak.href}
                        className={`block px-3 py-2 rounded-lg text-sm ${
                          anak.aktif
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {anak.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
