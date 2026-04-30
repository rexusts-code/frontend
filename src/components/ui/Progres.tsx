import React from 'react'

interface KemajuanProps {
  nilai: number
  maksimal?: number
  varian?: 'default' | 'sukses' | 'kesalahan' | 'peringatan'
  ukuran?: 'kecil' | 'sedang' | 'besar'
  tampilkanTeks?: boolean
  className?: string
}

export const Progress: React.FC<KemajuanProps> = ({
  nilai,
  maksimal = 100,
  varian = 'default',
  ukuran = 'sedang',
  tampilkanTeks = false,
  className = '',
}) => {
  const persen = Math.min((nilai / maksimal) * 100, 100)

  const gayaVarian = {
    default: 'bg-blue-600',
    sukses: 'bg-green-600',
    kesalahan: 'bg-red-600',
    peringatan: 'bg-yellow-600',
  }

  const gayaUkuran = {
    kecil: 'h-1',
    sedang: 'h-2',
    besar: 'h-4',
  }

  return (
    <div className={`w-full ${className}`}>
      <div
        className={`w-full bg-gray-200 rounded-full overflow-hidden ${gayaUkuran[ukuran]}`}
      >
        <div
          className={`h-full ${gayaVarian[varian]} transition-all duration-300`}
          style={{ width: `${persen}%` }}
        />
      </div>
      {tampilkanTeks && (
        <p className="text-xs text-gray-500 mt-1">{Math.round(persen)}%</p>
      )}
    </div>
  )
}
