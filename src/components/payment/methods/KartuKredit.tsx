import React, { useState } from 'react'
import { Input } from '../../ui/Input'
import { Button } from '../../ui/Tombol'
import { Checkbox } from '../../ui/KotakCentang'
import { Card } from '../../ui/Kartu'

interface CreditCardProps {
  padaBayar: (data: DataKartu) => void
  muat?: boolean
  error?: string
  className?: string
}

interface DataKartu {
  nomor: string
  namaPemilik: string
  expiryBulan: string
  expiryTahun: string
  cvv: string
  simpanKartu: boolean
}

export const CreditCard: React.FC<CreditCardProps> = ({
  padaBayar,
  muat = false,
  error,
  className = '',
}) => {
  const [data, setData] = useState<DataKartu>({
    nomor: '',
    namaPemilik: '',
    expiryBulan: '',
    expiryTahun: '',
    cvv: '',
    simpanKartu: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    padaBayar(data)
  }

  const handleNomorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '')
    if (value.length > 16) value = value.slice(0, 16)
    const formatted = value.match(/.{1,4}/g)?.join(' ') || value
    setData({ ...data, nomor: formatted })
  }

  return (
    <Card className={className} judul="Kartu Kredit/Debit">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Nomor Kartu */}
        <Input
          label="Nomor Kartu"
          placeholder="1234 5678 9012 3456"
          value={data.nomor}
          onChange={handleNomorChange}
          required
        />

        {/* Nama Pemilik */}
        <Input
          label="Nama Pemilik"
          placeholder="JOHN DOE"
          value={data.namaPemilik}
          onChange={(e) =>
            setData({ ...data, namaPemilik: e.target.value.toUpperCase() })
          }
          required
        />

        {/* Expiry & CVV */}
        <div className="grid grid-cols-3 gap-3">
          <Input
            label="Bulan"
            placeholder="MM"
            value={data.expiryBulan}
            onChange={(e) => {
              let val = e.target.value.replace(/\D/g, '')
              if (val.length > 2) val = val.slice(0, 2)
              setData({ ...data, expiryBulan: val })
            }}
            required
          />
          <Input
            label="Tahun"
            placeholder="YY"
            value={data.expiryTahun}
            onChange={(e) => {
              let val = e.target.value.replace(/\D/g, '')
              if (val.length > 2) val = val.slice(0, 2)
              setData({ ...data, expiryTahun: val })
            }}
            required
          />
          <Input
            label="CVV"
            placeholder="123"
            type="password"
            value={data.cvv}
            onChange={(e) => {
              let val = e.target.value.replace(/\D/g, '')
              if (val.length > 3) val = val.slice(0, 3)
              setData({ ...data, cvv: val })
            }}
            required
          />
        </div>

        {/* Simpan Kartu */}
        <Checkbox
          label="Simpan kartu untuk pembayaran berikutnya"
          diperiksa={data.simpanKartu}
          padaUbah={(checked) => setData({ ...data, simpanKartu: checked })}
        />

        {error && (
          <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
            {error}
          </div>
        )}

        <Button
          type="submit"
          muat={muat}
          anak="Bayar Sekarang"
          className="w-full"
        />
      </form>
    </Card>
  )
}
