import React from 'react'

interface MetodeBayar {
  id: string
  nama: string
  ikon?: React.ReactNode
  deskripsi?: string
  tersedia?: boolean
}

interface PaymentMethodProps {
  metode: MetodeBayar[]
  nilai?: string
  padaPilih: (id: string) => void
  label?: string
  className?: string
}

export const PaymentMethod: React.FC<PaymentMethodProps> = ({
  metode,
  nilai,
  padaPilih,
  label = 'Pilih Metode',
  className = '',
}) => {
  return (
    <div className={className}>
      {label && (
        <h3 className="text-lg font-semibold mb-4">{label}</h3>
      )}
      <div className="space-y-2">
        {metode.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => m.tersedia !== false && padaPilih(m.id)}
            disabled={m.tersedia === false}
            className={`w-full flex items-center gap-4 p-4 rounded-lg border transition-all ${
              nilai === m.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            } ${m.tersedia === false ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {m.ikon && (
              <div className="text-3xl flex-shrink-0">{m.ikon}</div>
            )}
            <div className="flex-1 text-left">
              <p className="font-medium">{m.nama}</p>
              {m.deskripsi && (
                <p className="text-sm text-gray-500">{m.deskripsi}</p>
              )}
            </div>
            <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center">
              {nilai === m.id && (
                <div className="w-3 h-3 rounded-full bg-blue-500" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
