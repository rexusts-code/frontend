import React from 'react'

interface TombolProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  varian?: 'primer' | 'sekunder' | 'sukses' | 'teks' | 'bahaya'
  ukuran?: 'kecil' | 'sedang' | 'besar'
  loading?: boolean
  muat?: boolean
  ikon?: React.ReactNode
  anak: React.ReactNode
}

export const Button: React.FC<TombolProps> = ({
  varian = 'primer',
  ukuran = 'sedang',
  loading = false,
  muat = false,
  ikon,
  anak,
  className = '',
  disabled,
  ...props
}) => {
  const isLoading = loading || muat
  const gayaVarian = {
    primer: 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400',
    sekunder:
      'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 disabled:bg-gray-100',
    sukses: 'bg-green-600 text-white hover:bg-green-700 disabled:bg-green-400',
    teks: 'text-blue-600 hover:bg-blue-50 disabled:text-blue-400',
    bahaya: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-400',
  }

  const gayaUkuran = {
    kecil: 'px-3 py-1.5 text-sm',
    sedang: 'px-4 py-2 text-base',
    besar: 'px-6 py-3 text-lg',
  }

  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${gayaVarian[varian]} ${gayaUkuran[ukuran]} ${className}`}
      {...props}
    >
      {isLoading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {ikon && !isLoading && <span>{ikon}</span>}
      {anak}
    </button>
  )
}
