import React, { useState } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Tombol'
import { Checkbox } from '../ui/KotakCentang'

interface FormDaftarProps {
  padaDaftar: (nama: string, email: string, sandi: string) => void
  padaMasuk?: () => void
  muat?: boolean
  error?: string
  className?: string
}

export const RegisterForm: React.FC<FormDaftarProps> = ({
  padaDaftar,
  padaMasuk,
  muat = false,
  error,
  className = '',
}) => {
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [sandi, setSandi] = useState('')
  const [konfirmasiSandi, setKonfirmasiSandi] = useState('')
  const [setuju, Setuju] = useState(false)
  const [tampilSandi, setTampilSandi] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (sandi !== konfirmasiSandi) {
      return
    }
    padaDaftar(nama, email, sandi)
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <Input
        label="Nama Lengkap"
        tempatPegang="John Doe"
        value={nama}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNama(e.target.value)}
        required
      />

      <Input
        label="Email"
        type="email"
        tempatPegang="nama@email.com"
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
        required
      />

      <Input
        label="Kata Sandi"
        type={tampilSandi ? 'text' : 'password'}
        tempatPegang="Minimal 8 karakter"
        value={sandi}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSandi(e.target.value)}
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
        label="Konfirmasi Kata Sandi"
        type={tampilSandi ? 'text' : 'password'}
        tempatPegang="Ulangi kata sandi"
        value={konfirmasiSandi}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKonfirmasiSandi(e.target.value)}
        required
      />

      <Checkbox
        label="Saya setuju dengan Syarat & Ketentuan"
        diperiksa={setuju}
        padaUbah={Setuju}
      />

      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </div>
      )}

      <Button
        type="submit"
        muat={muat}
        anak="Daftar"
        className="w-full"
        disabled={sandi !== konfirmasiSandi || !setuju}
      />

      {padaMasuk && (
        <p className="text-center text-sm text-gray-600">
          Sudah punya akun?{' '}
          <button
            type="button"
            onClick={padaMasuk}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Masuk sekarang
          </button>
        </p>
      )}
    </form>
  )
}
