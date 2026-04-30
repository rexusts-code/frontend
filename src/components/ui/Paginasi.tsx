import React from 'react'

interface PaginasiProps {
  halamanAktif: number
  totalHalaman: number
  padaUbahHalaman: (halaman: number) => void
  siblings?: number
  className?: string
}

export const Pagination: React.FC<PaginasiProps> = ({
  halamanAktif,
  totalHalaman,
  padaUbahHalaman,
  siblings = 1,
  className = '',
}) => {
  const renderHalaman = () => {
    const halaman = []

    for (let i = 1; i <= totalHalaman; i++) {
      if (
        i === 1 ||
        i === totalHalaman ||
        (i >= halamanAktif - siblings && i <= halamanAktif + siblings)
      ) {
        halaman.push(i)
      } else if (
        i === halamanAktif - siblings - 1 ||
        i === halamanAktif + siblings + 1
      ) {
        halaman.push('...')
      }
    }

    return halaman
  }

  return (
    <nav className={`flex items-center gap-1 ${className}`} aria-label="Paginasi">
      <button
        onClick={() => padaUbahHalaman(halamanAktif - 1)}
        disabled={halamanAktif === 1}
        className="px-3 py-1 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ←
      </button>

      {renderHalaman().map((hal, idx) =>
        hal === '...' ? (
          <span key={idx} className="px-3 py-1 text-gray-400">
            ...
          </span>
        ) : (
          <button
            key={idx}
            onClick={() => padaUbahHalaman(hal as number)}
            className={`px-3 py-1 rounded-lg ${
              hal === halamanAktif
                ? 'bg-blue-600 text-white'
                : 'border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {hal}
          </button>
        )
      )}

      <button
        onClick={() => padaUbahHalaman(halamanAktif + 1)}
        disabled={halamanAktif === totalHalaman}
        className="px-3 py-1 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        →
      </button>
    </nav>
  )
}
