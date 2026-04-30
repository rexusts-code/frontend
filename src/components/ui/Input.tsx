import React from 'react'

interface MasukanProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  tempatPegang?: string
  error?: string
  ikonKiri?: React.ReactNode
  ikonKanan?: React.ReactNode
  labelBantuan?: string
}

export const Input: React.FC<MasukanProps> = ({
  label,
  tempatPegang,
  error,
  ikonKiri,
  ikonKanan,
  labelBantuan,
  className = '',
  value,
  onChange,
  ...props
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        {ikonKiri && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            {ikonKiri}
          </div>
        )}
        <input
          placeholder={tempatPegang}
          value={value}
          onChange={onChange}
          className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 ${error ? 'border-red-500' : 'border-gray-300'} ${ikonKiri ? 'pl-10' : ''} ${ikonKanan ? 'pr-10' : ''}`}
          {...props}
        />
        {ikonKanan && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
            {ikonKanan}
          </div>
        )}
      </div>
      {labelBantuan && !error && (
        <p className="text-xs text-gray-500 mt-1">{labelBantuan}</p>
      )}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
