import React, { useState } from 'react'

interface PenilaianProps {
  nilai: number
  padaUbah: (nilai: number) => void
  maksimal?: number
  hanyaBaca?: boolean
  ukuran?: 'kecil' | 'sedang' | 'besar'
  className?: string
}

export const Rating: React.FC<PenilaianProps> = ({
  nilai,
  padaUbah,
  maksimal = 5,
  hanyaBaca = false,
  ukuran = 'sedang',
  className = '',
}) => {
  const [hover, setHover] = useState<number | null>(null)

  const gayaUkuran = {
    kecil: 'text-lg',
    sedang: 'text-2xl',
    besar: 'text-4xl',
  }

  return (
    <div className={`flex gap-1 ${className}`}>
      {Array.from({ length: maksimal }, (_, i) => i + 1).map((bintang) => (
        <button
          key={bintang}
          type="button"
          disabled={hanyaBaca}
          onMouseEnter={() => !hanyaBaca && setHover(bintang)}
          onMouseLeave={() => !hanyaBaca && setHover(null)}
          onClick={() => !hanyaBaca && padaUbah(bintang)}
          className={`${gayaUkuran[ukuran]} ${
            bintang <= (hover ?? nilai)
              ? 'text-yellow-400'
              : 'text-gray-300'
          } ${hanyaBaca ? 'cursor-default' : 'cursor-pointer hover:scale-110'} transition-transform`}
        >
          ★
        </button>
      ))}
    </div>
  )
}
