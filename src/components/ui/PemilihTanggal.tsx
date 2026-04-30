import React from 'react'
import ReactDatePicker from 'react-datepicker'
import { id } from 'date-fns/locale'
import 'react-datepicker/dist/react-datepicker.css'

interface PemilihTanggalProps {
  label?: string
  nilai: Date | null
  onChange: (tanggal: Date | null) => void
  tempatPegang?: string
  nonaktif?: boolean
  error?: string
  minTanggal?: Date
  maxTanggal?: Date
  className?: string
}

export const PemilihTanggal: React.FC<PemilihTanggalProps> = ({
  label,
  nilai,
  onChange,
  tempatPegang = 'Pilih tanggal',
  nonaktif = false,
  error,
  minTanggal,
  maxTanggal,
  className = '',
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <ReactDatePicker
        selected={nilai}
        onChange={onChange}
        locale={id}
        dateFormat="dd MMMM yyyy"
        placeholderText={tempatPegang}
        disabled={nonaktif}
        minDate={minTanggal}
        maxDate={maxTanggal}
        className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 ${error ? 'border-red-500' : 'border-gray-300'}`}
      />
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
