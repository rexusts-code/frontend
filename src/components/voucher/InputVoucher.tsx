import { useState } from 'react'
import { TagIcon } from '../../icons/indeks'
import toast from 'react-hot-toast'

interface VoucherInputProps {
  onApply?: (code: string) => Promise<boolean>
  placeholder?: string
  disabled?: boolean
}

export function VoucherInput({ onApply, placeholder = 'Masukkan kode voucher', disabled = false }: VoucherInputProps) {
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!code.trim()) return

    setIsLoading(true)
    try {
      let success = false
      if (onApply) {
        success = await onApply(code.trim().toUpperCase())
      } else {
        // Mock validation
        await new Promise(resolve => setTimeout(resolve, 500))
        success = true
      }

      if (success) {
        toast.success('Voucher berhasil diterapkan!')
        setCode('')
      } else {
        toast.error('Kode voucher tidak valid')
      }
    } catch {
      toast.error('Terjadi kesalahan')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <TagIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder={placeholder}
          disabled={disabled || isLoading}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-50"
        />
      </div>
      <button
        type="submit"
        disabled={disabled || isLoading || !code.trim()}
        className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
      >
        {isLoading ? 'Memeriksa...' : 'Pakai'}
      </button>
    </form>
  )
}
