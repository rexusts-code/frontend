import React from 'react'
import { BookingCard } from './KartuPemesanan'

interface Layanan {
  id: string
  nama: string
  harga: number
  durasi: number
}

interface Penumpang {
  id: string
  nama: string
}

interface Booking {
  id: string
  layanan: Layanan
  penjaga?: Penumpang
  tanggal: Date
  jam: string
  status: 'menunggu' | 'dikonfirmasi' | 'selesai' | 'dibatalkan'
  namaPelanggan: string
  telepon: string
}

interface BookingListProps {
  booking: Booking[]
  filterStatus?: string
  padaEdit?: (id: string) => void
  padaBatal?: (id: string) => void
  kosong?: React.ReactNode
  className?: string
}

export const BookingList: React.FC<BookingListProps> = ({
  booking,
  filterStatus,
  padaEdit,
  padaBatal,
  kosong = <p className="text-center text-gray-500 py-8">Tidak ada booking</p>,
  className = '',
}) => {
  const bookingDifilter = filterStatus
    ? booking.filter((b) => b.status === filterStatus)
    : booking

  if (bookingDifilter.length === 0) {
    return <div className={className}>{kosong}</div>
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {bookingDifilter.map((item) => (
        <BookingCard
          key={item.id}
          {...item}
          padaEdit={() => padaEdit?.(item.id)}
          padaBatal={() => padaBatal?.(item.id)}
        />
      ))}
    </div>
  )
}
