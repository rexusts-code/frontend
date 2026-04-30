import React, { useState } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Tombol'
import { PemilihTanggal } from '../ui/PemilihTanggal'
import { PemilihDropdown } from '../ui/Dropdown'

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

interface FormBookingProps {
  layanan: Layanan[]
  penjaga?: Penumpang[]
  padaBooking: (data: BookingData) => void
  muat?: boolean
  error?: string
  className?: string
}

interface BookingData {
  layananId: string
  penjagaId?: string
  tanggal: Date
  jam: string
  namaPelanggan: string
  telepon: string
  catatan?: string
}

export const BookingForm: React.FC<FormBookingProps> = ({
  layanan,
  penjaga = [],
  padaBooking,
  muat = false,
  error,
  className = '',
}) => {
  const [data, setData] = useState<BookingData>({
    layananId: '',
    penjagaId: '',
    tanggal: new Date(),
    jam: '',
    namaPelanggan: '',
    telepon: '',
    catatan: '',
  })

  const jamTersedia = [
    { nilai: '09:00', label: '09:00' },
    { nilai: '10:00', label: '10:00' },
    { nilai: '11:00', label: '11:00' },
    { nilai: '13:00', label: '13:00' },
    { nilai: '14:00', label: '14:00' },
    { nilai: '15:00', label: '15:00' },
    { nilai: '16:00', label: '16:00' },
    { nilai: '17:00', label: '17:00' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    padaBooking(data)
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <PemilihDropdown
        label="Pilih Layanan"
        pilihan={layanan.map((l) => ({ nilai: l.id, label: `${l.nama} - Rp${l.harga.toLocaleString('id-ID')}` }))}
        nilai={data.layananId ? { nilai: data.layananId, label: layanan.find((l) => l.id === data.layananId)?.nama || '' } : null}
        padaUbah={(item) => setData({ ...data, layananId: item.nilai as string })}
        tempatPegang="Pilih layanan"
      />

      {penjaga.length > 0 && (
        <PemilihDropdown
          label="Pilih Penjaga"
          pilihan={penjaga.map((p) => ({ nilai: p.id, label: p.nama }))}
          nilai={data.penjagaId ? { nilai: data.penjagaId, label: penjaga.find((p) => p.id === data.penjagaId)?.nama || '' } : null}
          padaUbah={(item) => setData({ ...data, penjagaId: item.nilai as string })}
          tempatPegang="Semua penjaga"
        />
      )}

      <PemilihTanggal
        label="Tanggal"
        nilai={data.tanggal}
        onChange={(tanggal) => tanggal && setData({ ...data, tanggal })}
        minTanggal={new Date()}
      />

      <PemilihDropdown
        label="Jam"
        pilihan={jamTersedia}
        nilai={data.jam ? { nilai: data.jam, label: data.jam } : null}
        padaUbah={(item) => setData({ ...data, jam: item.nilai as string })}
        tempatPegang="Pilih jam"
      />

      <Input
        label="Nama Anda"
        placeholder="John Doe"
        value={data.namaPelanggan}
        onChange={(e) => setData({ ...data, namaPelanggan: e.target.value })}
        required
      />

      <Input
        label="Nomor Telepon"
        type="tel"
        placeholder="08123456789"
        value={data.telepon}
        onChange={(e) => setData({ ...data, telepon: e.target.value })}
        required
      />

      <Input
        label="Catatan (opsional)"
        placeholder="Permintaan khusus"
        value={data.catatan}
        onChange={(e) => setData({ ...data, catatan: e.target.value })}
      />

      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </div>
      )}

      <Button
        type="submit"
        muat={muat}
        anak="Booking Sekarang"
        className="w-full"
      />
    </form>
  )
}
