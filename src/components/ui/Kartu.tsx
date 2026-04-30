import React from 'react'

interface KartuProps {
  judul?: string
  subJudul?: string
  anak?: React.ReactNode
  kaki?: React.ReactNode
  tanpaBayangan?: boolean
  className?: string
  children?: React.ReactNode
  onClick?: () => void
}

export const Card: React.FC<KartuProps> = ({
  judul,
  subJudul,
  anak,
  kaki,
  tanpaBayangan = false,
  className = '',
  children,
  onClick,
}) => {
  const konten = children ?? anak

  return (
    <div
      onClick={onClick}
      className={`rounded-xl border bg-white ${tanpaBayangan ? '' : 'shadow-md'} ${className}`}
    >
      {(judul || subJudul) && (
        <div className="border-b px-6 py-4">
          {judul && <h3 className="text-lg font-semibold">{judul}</h3>}
          {subJudul && (
            <p className="text-sm text-gray-500 mt-1">{subJudul}</p>
          )}
        </div>
      )}
      <div className="px-6 py-4">{konten}</div>
      {kaki && <div className="border-t px-6 py-4 bg-gray-50">{kaki}</div>}
    </div>
  )
}
