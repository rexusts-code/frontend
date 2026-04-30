import React from 'react'

interface LencanaProps {
  varian?: 'default' | 'sukses' | 'kesalahan' | 'peringatan' | 'info'
  ukuran?: 'kecil' | 'sedang' | 'besar'
  anak: React.ReactNode
  className?: string
}

export const Badge: React.FC<LencanaProps> = ({
  varian = 'default',
  ukuran = 'sedang',
  anak,
  className = '',
}) => {
  const gayaVarian = {
    default: 'bg-gray-100 text-gray-800',
    sukses: 'bg-green-100 text-green-800',
    kesalahan: 'bg-red-100 text-red-800',
    peringatan: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
  }

  const gayaUkuran = {
    kecil: 'px-2 py-0.5 text-xs',
    sedang: 'px-2.5 py-0.5 text-sm',
    besar: 'px-3 py-1 text-base',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${gayaVarian[varian]} ${gayaUkuran[ukuran]} ${className}`}
    >
      {anak}
    </span>
  )
}
