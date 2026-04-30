import React, { useState } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Tombol'
import { Alert } from '../ui/Peringatan'

interface FormLupaSandiProps {
  padaKirimEmail: (email: string) => void
  padaKembali?: () => void
  muat?: boolean
  sukses?: boolean
  error?: string
  className?: string
}

export const ForgotForm: React.FC<FormLupaSandiProps> = ({
  padaKirimEmail,
  padaKembali,
  muat = false,
  sukses = false,
  error,
  className = '',
}) => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    padaKirimEmail(email)
  }

  if (sukses) {
    return (
      <div className={`space-y-4 ${className}`}>
        <Alert
          varian="sukses"
          judul="Email Terkirim"
          anak="Cek inbox Anda untuk tautan reset kata sandi."
        />
        <Button
          type="button"
          varian="sekunder"
          onClick={padaKembali}
          anak="Kembali ke Masuk"
          className="w-full"
        />
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <p className="text-sm text-gray-600">
        Masukkan email Anda dan kami akan mengirimkan tautan reset kata sandi.
      </p>

      <Input
        label="Email"
        type="email"
        tempatPegang="nama@email.com"
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
        required
      />

      {error && (
        <Alert varian="kesalahan" anak={error} />
      )}

      <Button
        type="submit"
        muat={muat}
        anak="Kirim Email Reset"
        className="w-full"
      />

      <Button
        type="button"
        varian="teks"
        onClick={padaKembali}
        anak="← Kembali ke Masuk"
        className="w-full"
      />
    </form>
  )
}
