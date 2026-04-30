import React, { useState } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Tombol'
import { Alert } from '../ui/Peringatan'

interface FormResetSandiProps {
  padaResetSandi: (token: string, sandiBaru: string) => void
  token: string
  muat?: boolean
  sukses?: boolean
  error?: string
  className?: string
}

export const ResetForm: React.FC<FormResetSandiProps> = ({
  padaResetSandi,
  token,
  muat = false,
  sukses = false,
  error,
  className = '',
}) => {
  const [sandiBaru, setSandiBaru] = useState('')
  const [konfirmasiSandi, setKonfirmasiSandi] = useState('')
  const [tampilSandi, setTampilSandi] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (sandiBaru !== konfirmasiSandi) {
      return
    }
    padaResetSandi(token, sandiBaru)
  }

  if (sukses) {
    return (
      <div className={`space-y-4 ${className}`}>
        <Alert
          varian="sukses"
          judul="Berhasil"
          anak="Kata sandi Anda telah diubah. Silakan masuk dengan kata sandi baru."
        />
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <p className="text-sm text-gray-600">
        Masukkan kata sandi baru Anda.
      </p>

      <Input
        label="Kata Sandi Baru"
        type={tampilSandi ? 'text' : 'password'}
        tempatPegang="Minimal 8 karakter"
        value={sandiBaru}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSandiBaru(e.target.value)}
        required
        minLength={8}
        ikonKanan={
          <button
            type="button"
            onClick={() => setTampilSandi(!tampilSandi)}
            className="text-gray-400 hover:text-gray-600"
          >
            {tampilSandi ? '👁' : '👁‍🗨'}
          </button>
        }
      />

      <Input
        label="Konfirmasi Kata Sandi Baru"
        type={tampilSandi ? 'text' : 'password'}
        tempatPegang="Ulangi kata sandi"
        value={konfirmasiSandi}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKonfirmasiSandi(e.target.value)}
        required
      />

      {error && (
        <Alert varian="kesalahan" anak={error} />
      )}

      <Button
        type="submit"
        muat={muat}
        anak="Reset Kata Sandi"
        className="w-full"
        disabled={sandiBaru !== konfirmasiSandi}
      />
    </form>
  )
}
