import React from 'react'
import { Card } from '../../ui/Kartu'
import { Button } from '../../ui/Tombol'

interface CashProps {
  jumlah: number
  lokasi: string
  jamBuka?: string
  padaKonfirmasi: () => void
  className?: string
}

export const Cash: React.FC<CashProps> = ({
  jumlah,
  lokasi,
  jamBuka = '09:00 - 17:00',
  padaKonfirmasi,
  className = '',
}) => {
  return (
    <Card className={className} judul="Bayar Tunai">
      <p className="text-sm text-gray-500 mb-4">
        Bayar langsung di lokasi kami. reservation Anda akan ditahan sampai
        pembayaran diterima.
      </p>

      {/* Jumlah */}
      <div className="bg-green-50 p-4 rounded-lg mb-4 text-center">
        <p className="text-sm text-gray-500">Jumlah yang Harus Dibayar</p>
        <p className="text-2xl font-bold text-green-600">
          Rp{jumlah.toLocaleString('id-ID')}
        </p>
      </div>

      {/* Lokasi */}
      <div className="space-y-3 mb-4">
        <div>
          <p className="text-sm text-gray-500">Lokasi Pembayaran</p>
          <p className="font-medium">{lokasi}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Jam Buka</p>
          <p className="font-medium">{jamBuka}</p>
        </div>
      </div>

      {/* Catatan */}
      <div className="bg-yellow-50 border border-yellow-200 p-3 rounded mb-4">
        <p className="text-sm text-yellow-800">
          ⚠️ Harap bawa ID pesanan Anda saat datang untuk pembayaran
        </p>
      </div>

      <Button
        type="button"
        varian="primer"
        onClick={padaKonfirmasi}
        anak="Konfirmasi Pembayaran Tunai"
        className="w-full"
      />
    </Card>
  )
}
