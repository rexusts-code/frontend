import React from 'react'

interface PeringatanProps {
  varian?: 'sukses' | 'kesalahan' | 'peringatan' | 'info'
  judul?: string
  anak?: React.ReactNode
  bisaDitutup?: boolean
  padaTutup?: () => void
  className?: string
}

export const Alert: React.FC<PeringatanProps> = ({
  varian = 'info',
  judul,
  anak,
  bisaDitutup = false,
  padaTutup,
  className = '',
}) => {
  const gayaVarian = {
    sukses: 'bg-green-50 text-green-800 border-green-200',
    kesalahan: 'bg-red-50 text-red-800 border-red-200',
    peringatan: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    info: 'bg-blue-50 text-blue-800 border-blue-200',
  }

  const ikonVarian = {
    sukses: '✓',
    kesalahan: '✕',
    peringatan: '⚠',
    info: 'ℹ',
  }

  return (
    <div
      role="alert"
      className={`rounded-lg border p-4 ${gayaVarian[varian]} ${className}`}
    >
      <div className="flex items-start gap-3">
        <span className="text-lg">{ikonVarian[varian]}</span>
        <div className="flex-1">
          {judul && <h3 className="font-semibold mb-1">{judul}</h3>}
          {anak && <div className="text-sm">{anak}</div>}
        </div>
        {bisaDitutup && (
          <button
            onClick={padaTutup}
            className="text-current opacity-50 hover:opacity-100"
            aria-label="Tutup peringatan"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}
