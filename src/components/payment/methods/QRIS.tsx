import React from 'react'
import { Card } from '../../ui/Kartu'
import { Button } from '../../ui/Tombol'

interface QRISProps {
  qrCodeUrl?: string
  jumlah: number
  idPesanan: string
  waktuKadaluarsa?: Date
  padaSalin?: () => void
  padaDownload?: () => void
  className?: string
}

export const QRIS: React.FC<QRISProps> = ({
  qrCodeUrl,
  jumlah,
  idPesanan,
  waktuKadaluarsa,
  padaSalin,
  padaDownload,
  className = '',
}) => {
  return (
    <Card className={`text-center ${className}`} judul="Scan QRIS">
      <p className="text-sm text-gray-500 mb-4">
        Scan QR code di bawah ini dengan aplikasi mobile banking atau e-wallet
        Anda
      </p>

      {/* QR Code */}
      <div className="bg-white p-4 inline-block rounded-lg mb-4">
        {qrCodeUrl ? (
          <img src={qrCodeUrl} alt="QRIS Code" className="w-48 h-48" />
        ) : (
          <div className="w-48 h-48 bg-gray-100 flex items-center justify-center">
            <span className="text-6xl">📱</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">ID Pesanan</span>
          <span className="font-mono">{idPesanan}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Jumlah</span>
          <span className="font-bold text-lg">Rp{jumlah.toLocaleString('id-ID')}</span>
        </div>
        {waktuKadaluarsa && (
          <div className="flex justify-between">
            <span className="text-gray-500">Kadaluarsa</span>
            <span className="text-red-600">
              {waktuKadaluarsa.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-6">
        {padaSalin && (
          <Button
            type="button"
            varian="sekunder"
            onClick={padaSalin}
            anak="Salin ID"
            className="flex-1"
          />
        )}
        {padaDownload && (
          <Button
            type="button"
            varian="primer"
            onClick={padaDownload}
            anak="Download QR"
            className="flex-1"
          />
        )}
      </div>
    </Card>
  )
}
