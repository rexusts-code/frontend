import React from 'react'
import { Card } from '../ui/Kartu'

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

interface BookingSummaryProps {
  layanan: Layanan
  penjaga?: Penumpang
  tanggal: Date
  jam: string
  subtotal?: number
  diskon?: number
  pajak?: number
  className?: string
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  layanan,
  penjaga,
  tanggal,
  jam,
  subtotal,
  diskon = 0,
  pajak = 0,
  className = '',
}) => {
  const hitungTotal = () => {
    const base = subtotal || layanan.harga
    return base - diskon + pajak
  }

  return (
    <Card className={className} judul="Ringkasan Booking">
      <div className="space-y-3">
        {/* Layanan */}
        <div className="flex justify-between">
          <span className="text-gray-600">{layanan.nama}</span>
          <span className="font-medium">Rp{layanan.harga.toLocaleString('id-ID')}</span>
        </div>

        {/* Durasi */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Durasi</span>
          <span>{layanan.durasi} menit</span>
        </div>

        {/* Tanggal & Jam */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Tanggal</span>
          <span>
            {tanggal.toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Jam</span>
          <span>{jam}</span>
        </div>

        {/* Penjaga */}
        {penjaga && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Penjaga</span>
            <span>{penjaga.nama}</span>
          </div>
        )}

        {/* Subtotal */}
        {subtotal && (
          <div className="flex justify-between border-t pt-3">
            <span className="text-gray-600">Subtotal</span>
            <span>Rp{subtotal.toLocaleString('id-ID')}</span>
          </div>
        )}

        {/* Diskon */}
        {diskon > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Diskon</span>
            <span>-Rp{diskon.toLocaleString('id-ID')}</span>
          </div>
        )}

        {/* Pajak */}
        {pajak > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-600">Pajak</span>
            <span>Rp{pajak.toLocaleString('id-ID')}</span>
          </div>
        )}

        {/* Total */}
        <div className="flex justify-between border-t pt-3 text-lg font-bold">
          <span>Total</span>
          <span className="text-blue-600">
            Rp{hitungTotal().toLocaleString('id-ID')}
          </span>
        </div>
      </div>
    </Card>
  )
}
