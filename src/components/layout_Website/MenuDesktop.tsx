import React from 'react'

interface TautanMenu {
  label: string
  href: string
  aktif?: boolean
  anak?: TautanMenu[]
}

interface MenuDesktopProps {
  tautan: TautanMenu[]
  className?: string
}

export const DesktopMenu: React.FC<MenuDesktopProps> = ({
  tautan,
  className = '',
}) => {
  return (
    <nav className={`hidden lg:flex items-center gap-1 ${className}`}>
      {tautan.map((tautan) => (
        <div key={tautan.href} className="relative group">
          <a
            href={tautan.href}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tautan.aktif
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {tautan.label}
          </a>

          {/* Dropdown saat hover */}
          {tautan.anak?.length && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              {tautan.anak.map((anak) => (
                <a
                  key={anak.href}
                  href={anak.href}
                  className={`block px-4 py-2 text-sm ${
                    anak.aktif
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {anak.label}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  )
}
