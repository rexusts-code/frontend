import React from 'react'

interface SakelarProps {
  diperiksa: boolean
  padaUbah: (diperiksa: boolean) => void
  label?: string
  nonaktif?: boolean
  error?: string
  className?: string
}

export const Switch: React.FC<SakelarProps> = ({
  diperiksa,
  padaUbah,
  label,
  nonaktif = false,
  error,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={diperiksa}
        onClick={() => !nonaktif && padaUbah(!diperiksa)}
        disabled={nonaktif}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          diperiksa ? 'bg-blue-600' : 'bg-gray-200'
        } ${nonaktif ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            diperiksa ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
      {label && (
        <label
          className={`text-sm ${nonaktif ? 'text-gray-400' : 'text-gray-700'} ${error ? 'text-red-600' : ''}`}
        >
          {label}
        </label>
      )}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
