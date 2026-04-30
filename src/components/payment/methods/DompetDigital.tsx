import React from 'react'
import { Card } from '../../ui/Kartu'

interface EWalletProps {
  wallet: { nama: string; ikon?: React.ReactNode }[]
  jumlah: number
  padaPilih: (wallet: string) => void
  className?: string
}

export const EWallet: React.FC<EWalletProps> = ({
  wallet,
  jumlah,
  padaPilih,
  className = '',
}) => {
  return (
    <Card className={className} judul="E-Wallet">
      <p className="text-sm text-gray-500 mb-4">
        Pilih e-wallet untuk melanjutkan pembayaran
      </p>

      {/* Jumlah */}
      <div className="bg-gray-50 p-4 rounded-lg mb-4 text-center">
        <p className="text-sm text-gray-500">Jumlah Pembayaran</p>
        <p className="text-2xl font-bold text-gray-900">
          Rp{jumlah.toLocaleString('id-ID')}
        </p>
      </div>

      {/* Wallet Options */}
      <div className="grid grid-cols-2 gap-3">
        {wallet.map((w, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => padaPilih(w.nama)}
            className="border rounded-lg p-4 hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            {w.ikon ? (
              <div className="text-3xl mb-2">{w.ikon}</div>
            ) : (
              <div className="text-3xl mb-2">💳</div>
            )}
            <p className="font-medium text-sm">{w.nama}</p>
          </button>
        ))}
      </div>

      <p className="text-xs text-gray-400 mt-4 text-center">
        Anda akan diarahkan ke halaman pembayaran e-wallet
      </p>
    </Card>
  )
}
