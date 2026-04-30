import React from 'react'
import { PemilihDropdown } from '../ui/Dropdown'

interface SelectTimeProps {
  nilai?: string
  padaUbah: (jam: string) => void
  label?: string
  jamTersedia?: { nilai: string; label: string }[]
  wajib?: boolean
  className?: string
}

const jamDefault = [
  { nilai: '09:00', label: '09:00' },
  { nilai: '10:00', label: '10:00' },
  { nilai: '11:00', label: '11:00' },
  { nilai: '13:00', label: '13:00' },
  { nilai: '14:00', label: '14:00' },
  { nilai: '15:00', label: '15:00' },
  { nilai: '16:00', label: '16:00' },
  { nilai: '17:00', label: '17:00' },
]

export const SelectTime: React.FC<SelectTimeProps> = ({
  nilai,
  padaUbah,
  label = 'Pilih Jam',
  jamTersedia = jamDefault,
  wajib = false,
  className = '',
}) => {
  return (
    <div className={className}>
      <PemilihDropdown
        label={label}
        pilihan={jamTersedia}
        nilai={nilai ? { nilai, label: jamTersedia.find((j) => j.nilai === nilai)?.label || '' } : null}
        padaUbah={(item) => padaUbah(item.nilai as string)}
        tempatPegang="Pilih jam"
        error={wajib && !nilai ? 'Harap pilih jam' : undefined}
      />
    </div>
  )
}
