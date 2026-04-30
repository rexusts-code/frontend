import React from 'react'
import DatePicker from 'react-datepicker'
import { id } from 'date-fns/locale'
import 'react-datepicker/dist/react-datepicker.css'

interface PemilihWaktuProps {
  label?: string
  nilai: Date | null
  padaUbah: (tanggal: Date | null) => void
  tempatPegang?: string
  nonaktif?: boolean
  error?: string
  formatWaktu?: '12' | '24'
  intervalMenit?: number
  className?: string
}

export const TimePicker: React.FC<PemilihWaktuProps> = ({
  label,
  nilai,
  padaUbah,
  tempatPegang = 'Pilih waktu',
  nonaktif = false,
  error,
  formatWaktu = '24',
  intervalMenit = 30,
  className = '',
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <DatePicker
        selected={nilai}
        onChange={padaUbah}
        locale={id}
        showTimeSelect
        showTimeSelectOnly
        timeIntervals={intervalMenit}
        timeCaption="Waktu"
        dateFormat={formatWaktu === '24' ? 'HH:mm' : 'hh:mm aa'}
        placeholderText={tempatPegang}
        disabled={nonaktif}
        className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 ${error ? 'border-red-500' : 'border-gray-300'}`}
      />
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
