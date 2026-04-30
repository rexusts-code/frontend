import React, { useState } from 'react'

interface TautanNavbar {
  label: string
  href: string
  aktif?: boolean
}

interface NavbarProps {
  tautan: TautanNavbar[]
  logo?: React.ReactNode
  tautanKanan?: TautanNavbar[]
  className?: string
}

export const Navbar: React.FC<NavbarProps> = ({
  tautan,
  logo,
  tautanKanan,
  className = '',
}) => {
  const [menuTerbuka, setMenuTerbuka] = useState(false)

  return (
    <nav className={`bg-white border-b ${className}`}>
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            {logo && <div className="flex-shrink-0">{logo}</div>}

            {/* Desktop Menu */}
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              {tautan.map((t) => (
                <a
                  key={t.href}
                  href={t.href}
                  className={`inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 ${
                    t.aktif
                      ? 'border-blue-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}
                >
                  {t.label}
                </a>
              ))}
            </div>
          </div>

          {/* Kanan */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {tautanKanan?.map((t) => (
              <a
                key={t.href}
                href={t.href}
                className={`text-sm font-medium ${
                  t.aktif ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMenuTerbuka(!menuTerbuka)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
            >
              {menuTerbuka ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuTerbuka && (
        <div className="md:hidden border-t">
          <div className="pt-2 pb-3 space-y-1">
            {tautan.map((t) => (
              <a
                key={t.href}
                href={t.href}
                className={`block pl-3 pr-4 py-2 text-base font-medium ${
                  t.aktif
                    ? 'bg-blue-50 border-l-4 border-blue-500 text-blue-700'
                    : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                {t.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
