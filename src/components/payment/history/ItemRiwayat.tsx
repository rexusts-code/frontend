import React from 'react'
import { Card } from '../../ui/Kartu'
import { Badge } from '../../ui/Lencana'

interface HistoryItemProps {
  id: string
  tanggal: Date
  jumlah: number
  metode: string
  status: 'berhasil' | 'gagal' | 'menunggu'
  padaKlik?: () => void
  className?: string
}

const statusVarian: Record<string, 'sukses' | 'kesalahan' | 'peringatan'> = {
  berhasil: 'sukses',
  gagal: 'kesalahan',
  menunggu: 'peringatan',
}

export const HistoryItem: React.FC<HistoryItemProps> = ({
  id,
  tanggal,
  jumlah,
  metode,
  status,
  padaKlik,
  className = '',
}) => {
  return (
    <Card
      className={`cursor-pointer hover:shadow-md transition-shadow ${className}`}
      onClick={padaKlik}
      anak={
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
              {status === 'berhasil' ? '✓' : status === 'gagal' ? '✕' : '⏳'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium">{id}</p>
                <Badge
                  varian={statusVarian[status]}
                  anak={status}
                  ukuran="kecil"
                />
              </div>
              <p className="text-sm text-gray-500">
                {tanggal.toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                })}{' '}
                • {metode}
              </p>
            </div>
          </div>
          <p className="font-bold">Rp{jumlah.toLocaleString('id-ID')}</p>
        </div>
      }
    />
  )
}
