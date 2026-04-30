import React from 'react'
import { ServiceCard } from './KartuLayanan'

interface Layanan {
  id: string
  nama: string
  harga: number
  durasi: number
  deskripsi?: string
  gambar?: string
}

interface SelectServiceProps {
  layanan: Layanan[]
  nilai?: string
  padaUbah: (id: string) => void
  label?: string
  wajib?: boolean
  className?: string
}

export const SelectService: React.FC<SelectServiceProps> = ({
  layanan,
  nilai,
  padaUbah,
  label = 'Pilih Layanan',
  wajib = false,
  className = '',
}) => {
  return (
    <div className={className}>
      {label && (
        <h3 className="text-lg font-semibold mb-4">{label}</h3>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {layanan.map((l) => (
          <ServiceCard
            key={l.id}
            layanan={l}
            terpilih={nilai === l.id}
            padaPilih={() => padaUbah(l.id)}
          />
        ))}
      </div>
      {wajib && !nilai && (
        <p className="text-sm text-red-600 mt-2">Harap pilih layanan</p>
      )}
    </div>
  )
}
