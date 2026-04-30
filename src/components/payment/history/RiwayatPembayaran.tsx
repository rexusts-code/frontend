import React from 'react'
import { Card } from '../../ui/Kartu'
import { Badge } from '../../ui/Lencana'

interface RiwayatPembayaran {
  id: string
  tanggal: Date
  jumlah: number
  metode: string
  status: 'berhasil' | 'gagal' | 'menunggu'
  keterangan?: string
}

interface PaymentHistoryProps {
  riwayat: RiwayatPembayaran[]
  filterBulan?: number
  padaKlik?: (id: string) => void
  className?: string
}

const statusVarian: Record<string, 'sukses' | 'kesalahan' | 'peringatan'> = {
  berhasil: 'sukses',
  gagal: 'kesalahan',
  menunggu: 'peringatan',
}

export const PaymentHistory: React.FC<PaymentHistoryProps> = ({
  riwayat,
  filterBulan,
  padaKlik,
  className = '',
}) => {
  const difilter = filterBulan
    ? riwayat.filter(
        (r) => r.tanggal.getMonth() === filterBulan && r.tanggal.getFullYear() === new Date().getFullYear()
      )
    : riwayat

  if (difilter.length === 0) {
    return (
      <div className={className}>
        <p className="text-center text-gray-500 py-8">
          Tidak ada riwayat pembayaran
        </p>
      </div>
    )
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {difilter.map((item) => (
        <Card
          key={item.id}
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => padaKlik?.(item.id)}
          anak={
            <div className="flex justify-between items-center">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium">{item.id}</p>
                  <Badge
                    varian={statusVarian[item.status]}
                    anak={item.status}
                    ukuran="kecil"
                  />
                </div>
                <p className="text-sm text-gray-500">
                  {item.tanggal.toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}{' '}
                  • {item.metode}
                </p>
                {item.keterangan && (
                  <p className="text-xs text-gray-400 mt-1">{item.keterangan}</p>
                )}
              </div>
              <div className="text-right">
                <p className="font-bold">
                  Rp{item.jumlah.toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          }
        />
      ))}
    </div>
  )
}
