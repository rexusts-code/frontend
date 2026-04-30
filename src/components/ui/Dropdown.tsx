import React from 'react'

interface PemilihDropdownProps {
  label?: string
  pilihan: { nilai: string | number; label: string; nonaktif?: boolean }[]
  nilai: { nilai: string | number; label: string } | null
  padaUbah: (item: { nilai: string | number; label: string }) => void
  tempatPegang?: string
  nonaktif?: boolean
  error?: string
  className?: string
}

export const PemilihDropdown: React.FC<PemilihDropdownProps> = ({
  label,
  pilihan,
  nilai,
  padaUbah,
  tempatPegang = 'Pilih opsi',
  nonaktif = false,
  error,
  className = '',
}) => {
  const [terbuka, setTerbuka] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const klikDiLuar = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setTerbuka(false)
      }
    }
    document.addEventListener('mousedown', klikDiLuar)
    return () => document.removeEventListener('mousedown', klikDiLuar)
  }, [])

  return (
    <div className={className} ref={ref}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => !nonaktif && setTerbuka(!terbuka)}
          disabled={nonaktif}
          className={`w-full rounded-lg border px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 ${error ? 'border-red-500' : 'border-gray-300'} bg-white`}
        >
          <span className="block truncate">
            {nilai?.label || tempatPegang}
          </span>
          <span className="absolute inset-y-0 right-0 flex items-center pr-2">
            ▼
          </span>
        </button>
        {terbuka && (
          <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            {pilihan.map((item) => (
              <button
                key={item.nilai}
                type="button"
                disabled={item.nonaktif}
                onClick={() => {
                  padaUbah({ nilai: item.nilai, label: item.label })
                  setTerbuka(false)
                }}
                className={`relative w-full cursor-pointer select-none py-2 pl-10 pr-4 text-left ${
                  nilai?.nilai === item.nilai
                    ? 'bg-blue-50 text-blue-900 font-medium'
                    : 'text-gray-900 font-normal'
                } ${item.nonaktif ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
              >
                {nilai?.nilai === item.nilai && (
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600">
                    ✓
                  </span>
                )}
                <span className="block truncate">{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
