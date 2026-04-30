import React, { useState } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Tombol'
import { Checkbox } from '../ui/KotakCentang'

interface FormMasukProps {
  padaMasuk: (email: string, sandi: string) => void
  padaLupaSandi?: () => void
  padaDaftar?: () => void
  muat?: boolean
  error?: string
  ingatSaya?: boolean
  className?: string
}

export const LoginForm: React.FC<FormMasukProps> = ({
  padaMasuk,
  padaLupaSandi,
  padaDaftar,
  muat = false,
  error,
  ingatSaya = false,
  className = '',
}) => {
  const [email, setEmail] = useState('')
  const [sandi, setSandi] = useState('')
  const [ingat, setIngat] = useState(ingatSaya)
  const [tampilSandi, setTampilSandi] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    padaMasuk(email, sandi)
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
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
        tempatPegang="Masukkan kata sandi"
        value={sandi}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSandi(e.target.value)}
        required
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

      <div className="flex items-center justify-between">
        <Checkbox
          label="Ingat saya"
          diperiksa={ingat}
          padaUbah={setIngat}
        />
        {padaLupaSandi && (
          <button
            type="button"
            onClick={padaLupaSandi}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Lupa kata sandi?
          </button>
        )}
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </div>
      )}

      <Button
        type="submit"
        muat={muat}
        anak="Masuk"
        className="w-full"
      />

      {padaDaftar && (
        <p className="text-center text-sm text-gray-600">
          Belum punya akun?{' '}
          <button
            type="button"
            onClick={padaDaftar}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Daftar sekarang
          </button>
        </p>
      )}
    </form>
  )
}
