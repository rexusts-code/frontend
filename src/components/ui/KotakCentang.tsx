import React from 'react'

interface KotakCentangProps {
  label?: string
  diperiksa: boolean
  padaUbah: (diperiksa: boolean) => void
  nonaktif?: boolean
  error?: string
  className?: string
}

export const Checkbox: React.FC<KotakCentangProps> = ({
  label,
  diperiksa,
  padaUbah,
  nonaktif = false,
  error,
  className = '',
}) => {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <input
        type="checkbox"
        checked={diperiksa}
        onChange={(e) => padaUbah(e.target.checked)}
        disabled={nonaktif}
        className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
      />
      {label && (
        <div className="flex-1">
          <label
            className={`text-sm ${nonaktif ? 'text-gray-400' : 'text-gray-700'} ${error ? 'text-red-600' : ''}`}
          >
            {label}
          </label>
          {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
        </div>
      )}
    </div>
  )
}
