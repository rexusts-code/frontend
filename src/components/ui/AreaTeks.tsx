import React from 'react'

interface AreaTeksProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  tempatPegang?: string
  error?: string
  labelBantuan?: string
  hitungKarakter?: boolean
  maksKarakter?: number
}

export const Textarea: React.FC<AreaTeksProps> = ({
  label,
  tempatPegang,
  error,
  labelBantuan,
  hitungKarakter = false,
  maksKarakter,
  className = '',
  value,
  onChange,
  ...props
}) => {
  const nilai = (value as string) ?? ''
  const panjang = nilai.length
  const sisa = maksKarakter ? maksKarakter - panjang : null

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <textarea
        placeholder={tempatPegang}
        value={value}
        onChange={onChange}
        maxLength={maksKarakter}
        className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 ${error ? 'border-red-500' : 'border-gray-300'}`}
        rows={4}
        {...props}
      />
      <div className="flex justify-between mt-1">
        {labelBantuan && !error && (
          <p className="text-xs text-gray-500">{labelBantuan}</p>
        )}
        {hitungKarakter && (
          <p
            className={`text-xs ml-auto ${sisa !== null && sisa < 0 ? 'text-red-600' : 'text-gray-500'}`}
          >
            {panjang}{maksKarakter && `/${maksKarakter}`} karakter
          </p>
        )}
      </div>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
