import React from 'react'

interface TautanMenu {
  label: string
  href: string
  aktif?: boolean
}

interface MenuTabletProps {
  tautan: TautanMenu[]
  className?: string
}

export const TabletMenu: React.FC<MenuTabletProps> = ({
  tautan,
  className = '',
}) => {
  return (
    <nav className={`hidden md:flex lg:hidden items-center gap-2 ${className}`}>
      {tautan.map((tautan) => (
        <a
          key={tautan.href}
          href={tautan.href}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            tautan.aktif
              ? 'bg-blue-50 text-blue-700'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {tautan.label}
        </a>
      ))}
    </nav>
  )
}
