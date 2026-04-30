import React, { type ReactNode } from 'react'

interface KolomTabel<T> {
  kunci: string
  label: string
  lebar?: string
  render?: (baris: T) => ReactNode
}

interface TabelProps<T> {
  kolom: KolomTabel<T>[]
  baris: T[]
  kunciBaris?: keyof T | string
  kosong?: ReactNode
  className?: string
}

export const Table = <T extends Record<string, unknown>>({
  kolom,
  baris,
  kunciBaris = 'id',
  kosong = <p className="text-center text-gray-500 py-8">Tidak ada data</p>,
  className = '',
}: TabelProps<T>) => {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {kolom.map((kol) => (
              <th
                key={kol.kunci}
                scope="col"
                style={{ width: kol.lebar }}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {kol.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {baris.length === 0 ? (
            <tr>
              <td colSpan={kolom.length} className="px-6 py-8">
                {kosong}
              </td>
            </tr>
          ) : (
            baris.map((baris, idx) => (
              <tr key={(baris[kunciBaris as keyof T] as string | number) ?? idx} className="hover:bg-gray-50">
                {kolom.map((kol) => (
                  <td key={kol.kunci} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {kol.render ? kol.render(baris) : (baris[kol.kunci as keyof T] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
