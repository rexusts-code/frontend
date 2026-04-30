import React from 'react'

interface RadioProps {
  label?: string
  nilai: string
  grupNilai: string
  padaUbah: (nilai: string) => void
  nonaktif?: boolean
  error?: string
  className?: string
}

export const Radio: React.FC<RadioProps> = ({
  label,
  nilai,
  grupNilai,
  padaUbah,
  nonaktif = false,
  error,
  className = '',
}) => {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <input
        type="radio"
        name="grup-radio"
        value={nilai}
        checked={nilai === grupNilai}
        onChange={(e) => padaUbah(e.target.value)}
        disabled={nonaktif}
        className="mt-1 h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
      />
      <div className="flex-1">
        {label && (
          <label
            className={`text-sm ${nonaktif ? 'text-gray-400' : 'text-gray-700'} ${error ? 'text-red-600' : ''}`}
          >
            {label}
          </label>
        )}
        {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
      </div>
    </div>
  )
}
