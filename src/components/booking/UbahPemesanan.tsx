import React, { useState } from 'react'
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

interface EditBookingProps {
  bookingId: string
  layananAwal: Layanan
  penjagaAwal?: Penumpang
  tanggalAwal: Date
  jamAwal: string
  layanan: Layanan[]
  penjaga?: Penumpang[]
  padaSimpan: (data: EditData) => void
  padaBatal: () => void
  muat?: boolean
  error?: string
  className?: string
}

interface EditData {
  layananId: string
  penjagaId?: string
  tanggal: Date
  jam: string
}

export const EditBooking: React.FC<EditBookingProps> = ({
  bookingId,
  layananAwal,
  penjagaAwal,
  tanggalAwal,
  jamAwal,
  layanan,
  penjaga = [],
  padaSimpan,
  padaBatal,
  muat = false,
  error,
  className = '',
}) => {
  const [data, setData] = useState<EditData>({
    layananId: layananAwal.id,
    penjagaId: penjagaAwal?.id,
    tanggal: tanggalAwal,
    jam: jamAwal,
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
    padaSimpan(data)
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <div className="bg-gray-50 p-4 rounded-lg mb-4">
        <p className="text-sm text-gray-600">
          Mengedit booking <strong>#{bookingId}</strong>
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Ubah Layanan
        </label>
        <select
          value={data.layananId}
          onChange={(e) => setData({ ...data, layananId: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {layanan.map((l) => (
            <option key={l.id} value={l.id}>
              {l.nama} - Rp{l.harga.toLocaleString('id-ID')}
            </option>
          ))}
        </select>
      </div>

      {penjaga.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ubah Penjaga
          </label>
          <select
            value={data.penjagaId || ''}
            onChange={(e) => setData({ ...data, penjagaId: e.target.value })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Semua penjaga</option>
            {penjaga.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Ubah Tanggal
        </label>
        <input
          type="date"
          value={data.tanggal.toISOString().split('T')[0]}
          onChange={(e) => setData({ ...data, tanggal: new Date(e.target.value) })}
          min={new Date().toISOString().split('T')[0]}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Ubah Jam
        </label>
        <select
          value={data.jam}
          onChange={(e) => setData({ ...data, jam: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Pilih jam</option>
          {jamTersedia.map((j) => (
            <option key={j.nilai} value={j.nilai}>
              {j.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="flex gap-2 pt-4">
        <Button
          type="button"
          varian="sekunder"
          onClick={padaBatal}
          anak="Batal"
          className="flex-1"
        />
        <Button
          type="submit"
          varian="primer"
          muat={muat}
          anak="Simpan Perubahan"
          className="flex-1"
        />
      </div>
    </form>
  )
}
