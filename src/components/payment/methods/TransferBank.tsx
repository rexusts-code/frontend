import React from 'react'
import { Card } from '../../ui/Kartu'
import { Button } from '../../ui/Tombol'

interface BankTransferProps {
  bank: { nama: string; nomor: string; atasNama: string }[]
  jumlah: number
  idPesanan: string
  padaSalin: (bank: string) => void
  padaKonfirmasi: () => void
  className?: string
}

export const BankTransfer: React.FC<BankTransferProps> = ({
  bank,
  jumlah,
  idPesanan,
  padaSalin,
  padaKonfirmasi,
  className = '',
}) => {
  return (
    <Card className={className} judul="Transfer Bank">
      <p className="text-sm text-gray-500 mb-4">
        Transfer ke salah satu rekening di bawah ini sesuai jumlah yang tertera
      </p>

      {/* Jumlah */}
      <div className="bg-blue-50 p-4 rounded-lg mb-4 text-center">
        <p className="text-sm text-gray-500">Jumlah Transfer</p>
        <p className="text-2xl font-bold text-blue-600">
          Rp{jumlah.toLocaleString('id-ID')}
        </p>
      </div>

      {/* Rekening */}
      <div className="space-y-3 mb-4">
        {bank.map((b, idx) => (
          <div key={idx} className="border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <p className="font-semibold">{b.nama}</p>
              <Button
                type="button"
                varian="teks"
                ukuran="kecil"
                onClick={() => padaSalin(b.nomor)}
                anak="Salin"
              />
            </div>
            <p className="font-mono text-lg mb-1">{b.nomor}</p>
            <p className="text-sm text-gray-500">a.n {b.atasNama}</p>
          </div>
        ))}
      </div>

      {/* ID Pesanan */}
      <div className="bg-gray-50 p-3 rounded mb-4">
        <p className="text-sm text-gray-500">ID Pesanan</p>
        <p className="font-mono">{idPesanan}</p>
      </div>

      {/* Konfirmasi */}
      <Button
        type="button"
        varian="primer"
        onClick={padaKonfirmasi}
        anak="Saya Sudah Transfer"
        className="w-full"
      />
    </Card>
  )
}
