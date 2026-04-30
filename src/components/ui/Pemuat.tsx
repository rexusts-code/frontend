import React from 'react'

interface PemuatProps {
  ukuran?: 'kecil' | 'sedang' | 'besar'
  teks?: string
  penuhLayar?: boolean
  className?: string
}

export const Loader: React.FC<PemuatProps> = ({
  ukuran = 'sedang',
  teks,
  penuhLayar = false,
  className = '',
}) => {
  const gayaUkuran = {
    kecil: 'h-4 w-4',
    sedang: 'h-8 w-8',
    besar: 'h-12 w-12',
  }

  const konten = (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div
        className={`${gayaUkuran[ukuran]} animate-spin rounded-full border-4 border-gray-200 border-t-blue-600`}
      />
      {teks && <p className="text-sm text-gray-500">{teks}</p>}
    </div>
  )

  if (penuhLayar) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/80">
        {konten}
      </div>
    )
  }

  return konten
}
