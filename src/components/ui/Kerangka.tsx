import React from 'react'

interface KerangkaProps {
  varian?: 'teks' | 'lingkaran' | 'kotak' | 'gambar'
  ukuran?: 'kecil' | 'sedang' | 'besar'
  lebar?: string
  tinggi?: string
  className?: string
}

export const Skeleton: React.FC<KerangkaProps> = ({
  varian = 'teks',
  ukuran = 'sedang',
  lebar,
  tinggi,
  className = '',
}) => {
  const gayaUkuran = {
    kecil: 'h-4',
    sedang: 'h-8',
    besar: 'h-12',
  }

  const dasar = 'animate-pulse bg-gray-200 rounded'

  const styleInline = lebar || tinggi ? { width: lebar, height: tinggi } : undefined

  if (varian === 'lingkaran') {
    return (
      <div
        className={`${dasar} rounded-full ${gayaUkuran[ukuran]} ${className}`}
        style={styleInline}
      />
    )
  }

  if (varian === 'kotak' || varian === 'gambar') {
    return (
      <div
        className={`${dasar} ${gayaUkuran[ukuran]} ${className}`}
        style={styleInline}
      />
    )
  }

  return <div className={`${dasar} h-4 w-full ${className}`} />
}
