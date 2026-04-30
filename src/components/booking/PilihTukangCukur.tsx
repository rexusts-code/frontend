import React from 'react'
import { PemilihDropdown } from '../ui/Dropdown'

interface Penumpang {
  id: string
  nama: string
  foto?: string
  tersedia?: boolean
}

interface SelectBarberProps {
  penjaga: Penumpang[]
  nilai?: string
  padaUbah: (id: string) => void
  label?: string
  wajib?: boolean
  className?: string
}

export const SelectBarber: React.FC<SelectBarberProps> = ({
  penjaga,
  nilai,
  padaUbah,
  label = 'Pilih Penjaga',
  wajib = false,
  className = '',
}) => {
  const pilihan = penjaga.map((p) => ({
    nilai: p.id,
    label: `${p.nama}${p.tersedia === false ? ' (Sibuk)' : ''}`,
    nonaktif: p.tersedia === false,
  }))

  const nilaiObj = nilai ? { nilai, label: penjaga.find((p) => p.id === nilai)?.nama || '' } : null

  return (
    <div className={className}>
      <PemilihDropdown
        label={label}
        pilihan={pilihan}
        nilai={nilaiObj}
        padaUbah={(item) => padaUbah(item.nilai as string)}
        tempatPegang="Semua penjaga"
        error={wajib && !nilai ? 'Harap pilih penjaga' : undefined}
      />
    </div>
  )
}
