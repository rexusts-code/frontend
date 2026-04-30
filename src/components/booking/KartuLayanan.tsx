import React from 'react'
import { Card } from '../ui/Kartu'
import { Button } from '../ui/Tombol'

interface Layanan {
  id: string
  nama: string
  harga: number
  durasi: number
  deskripsi?: string
  gambar?: string
}

interface ServiceCardProps {
  layanan: Layanan
  terpilih?: boolean
  padaPilih: (layanan: Layanan) => void
  className?: string
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  layanan,
  terpilih = false,
  padaPilih,
  className = '',
}) => {
  return (
    <Card
      className={`${className} cursor-pointer transition-all hover:shadow-lg ${terpilih ? 'ring-2 ring-blue-500' : ''}`}
      onClick={() => padaPilih(layanan)}
      anak={
        <>
          {layanan.gambar && (
            <img
              src={layanan.gambar}
              alt={layanan.nama}
              className="w-full h-40 object-cover rounded-t-lg mb-4"
            />
          )}
          <h3 className="text-lg font-semibold mb-2">{layanan.nama}</h3>
          {layanan.deskripsi && (
            <p className="text-sm text-gray-600 mb-3">{layanan.deskripsi}</p>
          )}
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="text-sm text-gray-500">Durasi</p>
              <p className="font-medium">{layanan.durasi} menit</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Harga</p>
              <p className="font-bold text-blue-600">
                Rp{layanan.harga.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
          <Button
            type="button"
            varian={terpilih ? 'primer' : 'sekunder'}
            anak={terpilih ? 'Terpilih' : 'Pilih'}
            className="w-full"
          />
        </>
      }
    />
  )
}
