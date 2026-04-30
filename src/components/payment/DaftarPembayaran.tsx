import React from 'react'
import { PaymentCard } from './KartuPembayaran'

interface Pembayaran {
  id: string
  jumlah: number
  tanggal: Date
  metode: string
  status: 'berhasil' | 'gagal' | 'menunggu'
  keterangan?: string
}

interface PaymentListProps {
  pembayaran: Pembayaran[]
  filterStatus?: string
  padaDetail?: (id: string) => void
  padaUlangi?: (id: string) => void
  kosong?: React.ReactNode
  className?: string
}

export const PaymentList: React.FC<PaymentListProps> = ({
  pembayaran,
  filterStatus,
  padaDetail,
  padaUlangi,
  kosong = <p className="text-center text-gray-500 py-8">Tidak ada riwayat pembayaran</p>,
  className = '',
}) => {
  const difilter = filterStatus
    ? pembayaran.filter((p) => p.status === filterStatus)
    : pembayaran

  if (difilter.length === 0) {
    return <div className={className}>{kosong}</div>
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {difilter.map((item) => (
        <PaymentCard
          key={item.id}
          pembayaran={item}
          padaDetail={() => padaDetail?.(item.id)}
          padaUlangi={() => padaUlangi?.(item.id)}
        />
      ))}
    </div>
  )
}
