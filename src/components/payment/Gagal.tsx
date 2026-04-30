import React from 'react'
import { PaymentStatus } from './StatusPembayaran'

interface FailedProps {
  jumlah?: number
  pesan?: string
  padaKembali?: () => void
  padaUlangi?: () => void
  className?: string
}

export const Failed: React.FC<FailedProps> = ({
  jumlah,
  pesan = 'Pembayaran Anda gagal diproses. Silakan coba lagi.',
  padaKembali,
  padaUlangi,
  className = '',
}) => {
  return (
    <PaymentStatus
      status="gagal"
      judul="Pembayaran Gagal"
      pesan={pesan}
      jumlah={jumlah}
      padaKembali={padaKembali}
      padaUlangi={padaUlangi}
      className={className}
    />
  )
}
