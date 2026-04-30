import React from 'react'

interface TooltipProps {
  konten: React.ReactNode
  anak: React.ReactNode
  posisi?: 'atas' | 'bawah' | 'kiri' | 'kanan'
  terbuka?: boolean
  className?: string
}

export const Tooltip: React.FC<TooltipProps> = ({
  konten,
  anak,
  posisi = 'atas',
  terbuka,
  className = '',
}) => {
  const [hover, setHover] = React.useState(false)
  const aktif = terbuka ?? hover

  const posisiGaya: Record<string, string> = {
    atas: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bawah: 'top-full left-1/2 -translate-x-1/2 mt-2',
    kiri: 'right-full top-1/2 -translate-y-1/2 mr-2',
    kanan: 'left-full top-1/2 -translate-y-1/2 ml-2',
  }

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {anak}
      {aktif && (
        <div
          className={`absolute z-50 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap ${posisiGaya[posisi]}`}
        >
          {konten}
          <div
            className={`absolute w-2 h-2 bg-gray-900 transform rotate-45 ${
              posisi === 'atas'
                ? 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2'
                : posisi === 'bawah'
                ? 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2'
                : posisi === 'kiri'
                ? 'right-0 top-1/2 -translate-y-1/2 translate-x-1/2'
                : 'left-0 top-1/2 -translate-y-1/2 -translate-x-1/2'
            }`}
          />
        </div>
      )}
    </div>
  )
}
