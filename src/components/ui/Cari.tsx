import React, { useState } from 'react'

interface PencarianProps {
  tempatPegang?: string
  padaCari: (kataKunci: string) => void
  nilai?: string
  nonaktif?: boolean
  tundaMs?: number
  className?: string
}

export const Search: React.FC<PencarianProps> = ({
  tempatPegang = 'Cari...',
  padaCari,
  nilai,
  nonaktif = false,
  tundaMs = 300,
  className = '',
}) => {
  const [lokal, setLokal] = useState(nilai ?? '')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nilaiBaru = e.target.value
    setLokal(nilaiBaru)

    const timeoutId = setTimeout(() => {
      padaCari(nilaiBaru)
    }, tundaMs)

    return () => clearTimeout(timeoutId)
  }

  return (
    <div className={`relative ${className}`}>
      <input
        type="text"
        value={nilai ?? lokal}
        onChange={handleChange}
        placeholder={tempatPegang}
        disabled={nonaktif}
        className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
      />
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
        🔍
      </div>
    </div>
  )
}
