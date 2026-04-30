import React from 'react'
import { PaymentStatus } from './StatusPembayaran'

interface SuccessProps {
  jumlah: number
  idPesanan?: string
  padaKembali?: () => void
  padaDownload?: () => void
  className?: string
}

export const Success: React.FC<SuccessProps> = ({
  jumlah,
  idPesanan,
  padaKembali,
  padaDownload,
  className = '',
}) => {
  return (
    <PaymentStatus
      status="berhasil"
      judul="Pembayaran Berhasil!"
      pesan={`Terima kasih! Pesanan ${idPesanan || ''} Anda telah dibayar.`}
      jumlah={jumlah}
      padaKembali={padaKembali}
      padaDownload={padaDownload}
      className={className}
    />
  )
}
