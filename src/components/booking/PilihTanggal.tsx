import React from 'react'
import { PemilihTanggal } from '../ui/PemilihTanggal'

interface SelectDateProps {
  nilai: Date | null
  padaUbah: (tanggal: Date | null) => void
  label?: string
  minTanggal?: Date
  maxTanggal?: Date
  wajib?: boolean
  className?: string
}

export const SelectDate: React.FC<SelectDateProps> = ({
  nilai,
  padaUbah,
  label = 'Pilih Tanggal',
  minTanggal,
  maxTanggal,
  wajib = false,
  className = '',
}) => {
  return (
    <div className={className}>
      <PemilihTanggal
        label={label}
        nilai={nilai}
        onChange={padaUbah}
        minTanggal={minTanggal || new Date()}
        maxTanggal={maxTanggal}
        error={wajib && !nilai ? 'Harap pilih tanggal' : undefined}
      />
    </div>
  )
}
