import React from 'react'
import { Card } from '../ui/Kartu'
import { Button } from '../ui/Tombol'
import { Checkbox } from '../ui/KotakCentang'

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

interface ConfirmBookingProps {
  layanan: Layanan
  penjaga?: Penumpang
  tanggal: Date
  jam: string
  namaPelanggan: string
  telepon: string
  email?: string
  catatan?: string
  setujuSyarat: boolean
  padaSetujuSyarat: (setuju: boolean) => void
  padaKonfirmasi: () => void
  padaKembali: () => void
  muat?: boolean
  className?: string
}

export const ConfirmBooking: React.FC<ConfirmBookingProps> = ({
  layanan,
  penjaga,
  tanggal,
  jam,
  namaPelanggan,
  telepon,
  email,
  catatan,
  setujuSyarat,
  padaSetujuSyarat,
  padaKonfirmasi,
  padaKembali,
  muat = false,
  className = '',
}) => {
  const totalHarga = layanan.harga

  return (
    <Card className={className} judul="Konfirmasi Booking">
      <div className="space-y-4">
        {/* Ringkasan Layanan */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Layanan</h4>
          <p className="text-lg">{layanan.nama}</p>
          <p className="text-sm text-gray-500">Durasi: {layanan.durasi} menit</p>
        </div>

        {/* Detail Booking */}
        <div>
          <h4 className="font-semibold mb-2">Detail Booking</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Tanggal</span>
              <p className="font-medium">
                {tanggal.toLocaleDateString('id-ID', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div>
              <span className="text-gray-500">Jam</span>
              <p className="font-medium">{jam}</p>
            </div>
          </div>
          {penjaga && (
            <div className="mt-2">
              <span className="text-gray-500">Penjaga</span>
              <p className="font-medium">{penjaga.nama}</p>
            </div>
          )}
        </div>

        {/* Info Pelanggan */}
        <div>
          <h4 className="font-semibold mb-2">Informasi Pelanggan</h4>
          <div className="space-y-1 text-sm">
            <p><span className="text-gray-500">Nama:</span> {namaPelanggan}</p>
            <p><span className="text-gray-500">Telepon:</span> {telepon}</p>
            {email && (
              <p><span className="text-gray-500">Email:</span> {email}</p>
            )}
          </div>
        </div>

        {/* Catatan */}
        {catatan && (
          <div>
            <h4 className="font-semibold mb-2">Catatan</h4>
            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
              {catatan}
            </p>
          </div>
        )}

        {/* Total */}
        <div className="border-t pt-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-2xl font-bold text-blue-600">
              Rp{totalHarga.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Syarat & Ketentuan */}
        <Checkbox
          label="Saya setuju dengan Syarat & Ketentuan yang berlaku"
          diperiksa={setujuSyarat}
          padaUbah={padaSetujuSyarat}
        />

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button
            type="button"
            varian="sekunder"
            onClick={padaKembali}
            anak="Kembali"
            className="flex-1"
          />
          <Button
            type="button"
            varian="primer"
            onClick={padaKonfirmasi}
            anak="Konfirmasi Booking"
            muat={muat}
            disabled={!setujuSyarat}
            className="flex-1"
          />
        </div>
      </div>
    </Card>
  )
}
