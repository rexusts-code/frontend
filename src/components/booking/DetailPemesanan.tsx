import React from 'react'
import { Card } from '../ui/Kartu'
import { Badge } from '../ui/Lencana'
import { Button } from '../ui/Tombol'

interface Layanan {
  id: string
  nama: string
  harga: number
  durasi: number
  deskripsi?: string
}

interface Penumpang {
  id: string
  nama: string
  foto?: string
}

interface BookingDetailProps {
  id: string
  layanan: Layanan
  penjaga?: Penumpang
  tanggal: Date
  jam: string
  status: 'menunggu' | 'dikonfirmasi' | 'selesai' | 'dibatalkan'
  namaPelanggan: string
  telepon: string
  email?: string
  catatan?: string
  metodeBayar?: string
  statusBayar?: 'belum' | 'lunas'
  padaEdit?: () => void
  padaBatal?: () => void
  padaKonfirmasi?: () => void
  className?: string
}

const statusLabel: Record<string, string> = {
  menunggu: 'Menunggu',
  'dikonfirmasi': 'Dikonfirmasi',
  'selesai': 'Selesai',
  'dibatalkan': 'Dibatalkan',
}

export const BookingDetail: React.FC<BookingDetailProps> = ({
  id,
  layanan,
  penjaga,
  tanggal,
  jam,
  status,
  namaPelanggan,
  telepon,
  email,
  catatan,
  metodeBayar,
  statusBayar,
  padaEdit,
  padaBatal,
  padaKonfirmasi,
  className = '',
}) => {
  return (
    <Card className={className} judul={`Detail Booking #${id}`}>
      <div className="space-y-6">
        {/* Status */}
        <div className="flex justify-between items-center">
          <Badge
            varian={
              status === 'menunggu'
                ? 'peringatan'
                : status === 'dikonfirmasi'
                ? 'sukses'
                : status === 'selesai'
                ? 'default'
                : 'kesalahan'
            }
            anak={statusLabel[status]}
            ukuran="besar"
          />
          {statusBayar && (
            <Badge
              varian={statusBayar === 'lunas' ? 'sukses' : 'peringatan'}
              anak={statusBayar === 'lunas' ? 'Lunas' : 'Belum Bayar'}
            />
          )}
        </div>

        {/* Info Layanan */}
        <div className="border-t border-b py-4">
          <h4 className="text-xl font-semibold mb-2">{layanan.nama}</h4>
          {layanan.deskripsi && (
            <p className="text-sm text-gray-600 mb-2">{layanan.deskripsi}</p>
          )}
          <div className="flex gap-4 text-sm text-gray-500">
            <span>Durasi: {layanan.durasi} menit</span>
            <span>•</span>
            <span>Rp{layanan.harga.toLocaleString('id-ID')}</span>
          </div>
        </div>

        {/* Detail Waktu */}
        <div>
          <h5 className="font-medium mb-2">Waktu Booking</h5>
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
        </div>

        {/* Penjaga */}
        {penjaga && (
          <div>
            <h5 className="font-medium mb-2">Penjaga</h5>
            <div className="flex items-center gap-3">
              {penjaga.foto && (
                <img
                  src={penjaga.foto}
                  alt={penjaga.nama}
                  className="w-12 h-12 rounded-full object-cover"
                />
              )}
              <span className="font-medium">{penjaga.nama}</span>
            </div>
          </div>
        )}

        {/* Info Pelanggan */}
        <div>
          <h5 className="font-medium mb-2">Informasi Pelanggan</h5>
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
            <h5 className="font-medium mb-2">Catatan</h5>
            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
              {catatan}
            </p>
          </div>
        )}

        {/* Metode Pembayaran */}
        {metodeBayar && (
          <div>
            <h5 className="font-medium mb-2">Pembayaran</h5>
            <p className="text-sm">{metodeBayar}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-4 border-t">
          {status === 'menunggu' && padaKonfirmasi && (
            <Button
              type="button"
              varian="primer"
              onClick={padaKonfirmasi}
              anak="Konfirmasi"
              className="flex-1"
            />
          )}
          {padaEdit && status === 'menunggu' && (
            <Button
              type="button"
              varian="sekunder"
              onClick={padaEdit}
              anak="Edit"
              className="flex-1"
            />
          )}
          {padaBatal && status === 'menunggu' && (
            <Button
              type="button"
              varian="bahaya"
              onClick={padaBatal}
              anak="Batal"
              className="flex-1"
            />
          )}
        </div>
      </div>
    </Card>
  )
}
