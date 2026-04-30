import React from 'react'
import { Card } from '../ui/Kartu'
import { Badge } from '../ui/Lencana'
import { Button } from '../ui/Tombol'

interface Layanan {
  id: string
  nama: string
  harga: number
  durasi: number
}

interface Penumpang {
  id: string
  nama: string
}

interface BookingCardProps {
  id: string
  layanan: Layanan
  penjaga?: Penumpang
  tanggal: Date
  jam: string
  status: 'menunggu' | 'dikonfirmasi' | 'selesai' | 'dibatalkan'
  namaPelanggan: string
  telepon: string
  padaEdit?: () => void
  padaBatal?: () => void
  className?: string
}

const statusLabel: Record<string, string> = {
  menunggu: 'Menunggu',
  'dikonfirmasi': 'Dikonfirmasi',
  'selesai': 'Selesai',
  'dibatalkan': 'Dibatalkan',
}

const statusVarian: Record<string, 'peringatan' | 'sukses' | 'default' | 'kesalahan'> = {
  menunggu: 'peringatan',
  'dikonfirmasi': 'sukses',
  'selesai': 'default',
  'dibatalkan': 'kesalahan',
}

export const BookingCard: React.FC<BookingCardProps> = ({
  id,
  layanan,
  penjaga,
  tanggal,
  jam,
  status,
  namaPelanggan,
  telepon,
  padaEdit,
  padaBatal,
  className = '',
}) => {
  return (
    <Card className={className}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold">{layanan.nama}</h3>
          <p className="text-sm text-gray-500">ID: {id}</p>
        </div>
        <Badge varian={statusVarian[status]} anak={statusLabel[status]} />
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Tanggal</span>
          <span className="font-medium">
            {tanggal.toLocaleDateString('id-ID', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Jam</span>
          <span className="font-medium">{jam}</span>
        </div>
        {penjaga && (
          <div className="flex justify-between">
            <span className="text-gray-500">Penjaga</span>
            <span className="font-medium">{penjaga.nama}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-gray-500">Harga</span>
          <span className="font-medium">Rp{layanan.harga.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Pelanggan</span>
          <span className="font-medium">{namaPelanggan}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Telepon</span>
          <span className="font-medium">{telepon}</span>
        </div>
      </div>

      {(padaEdit || padaBatal) && status === 'menunggu' && (
        <div className="flex gap-2 mt-4 pt-4 border-t">
          {padaEdit && (
            <Button
              type="button"
              varian="sekunder"
              ukuran="kecil"
              onClick={padaEdit}
              anak="Edit"
              className="flex-1"
            />
          )}
          {padaBatal && (
            <Button
              type="button"
              varian="bahaya"
              ukuran="kecil"
              onClick={padaBatal}
              anak="Batal"
              className="flex-1"
            />
          )}
        </div>
      )}
    </Card>
  )
}
