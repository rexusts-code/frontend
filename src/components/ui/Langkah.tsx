import React from 'react'

interface Langkah {
  id: string
  label: string
  selesai?: boolean
}

interface StepperProps {
  langkah: Langkah[]
  aktif: number
  padaKlik?: (index: number) => void
  className?: string
}

export const Stepper: React.FC<StepperProps> = ({
  langkah,
  aktif,
  padaKlik,
  className = '',
}) => {
  return (
    <nav className={`flex items-center ${className}`} aria-label="Progress">
      {langkah.map((item, idx) => {
        const selesai = idx < aktif
        const sedangAktif = idx === aktif

        return (
          <div key={item.id} className="flex items-center">
            <div className="flex items-center">
              <button
                onClick={() => padaKlik?.(idx)}
                className={`relative flex h-8 w-8 items-center justify-center rounded-full ${
                  selesai
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : sedangAktif
                    ? 'border-2 border-blue-600 bg-white'
                    : 'border-2 border-gray-300 bg-white'
                } transition-colors`}
              >
                {selesai ? (
                  <span className="text-white text-sm">✓</span>
                ) : (
                  <span
                    className={`text-sm ${sedangAktif ? 'text-blue-600' : 'text-gray-300'}`}
                  >
                    {idx + 1}
                  </span>
                )}
              </button>
              <span
                className={`ml-2 text-sm font-medium ${
                  sedangAktif ? 'text-blue-600' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </div>
            {idx < langkah.length - 1 && (
              <div
                className={`mx-4 h-0.5 w-8 ${
                  selesai ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        )
      })}
    </nav>
  )
}
