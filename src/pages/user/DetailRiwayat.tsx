import { useParams, useNavigate } from 'react-router-dom'
import { UserMenu } from '../../components/user/MenuPengguna'
import { StarIcon } from '@heroicons/react/24/solid'

export function HistoryDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const booking = {
    id: id || '1',
    serviceName: 'Haircut + Styling',
    barberName: 'Andi Barber',
    date: '2026-04-15',
    time: '14:00',
    status: 'completed' as const,
    total: 150000,
    location: 'Cabang Jakarta Selatan',
    paymentMethod: 'QRIS',
    rating: 5,
    review: 'Hasil potongan bagus, sangat puas!',
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <UserMenu variant="bottom" />

      <main className="p-4">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Detail Riwayat</h1>
        </header>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded-full">
              Selesai
            </span>
            <span className="text-sm text-gray-500">{booking.date}</span>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-1">{booking.serviceName}</h2>
          <p className="text-gray-600 mb-4">{booking.barberName}</p>

          <div className="border-t pt-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500">Tanggal</span>
              <span className="font-medium">{booking.date}, {booking.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Lokasi</span>
              <span className="font-medium">{booking.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Pembayaran</span>
              <span className="font-medium">{booking.paymentMethod}</span>
            </div>
            <div className="flex justify-between pt-3 border-t">
              <span className="text-gray-500">Total</span>
              <span className="font-bold text-blue-600">Rp {booking.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {booking.rating && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="font-semibold mb-3">Rating Anda</h3>
            <div className="flex items-center gap-2 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  className={`w-6 h-6 ${star <= booking.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <p className="text-gray-600">{booking.review}</p>
          </div>
        )}

        {!booking.rating && booking.status === 'completed' && (
          <button
            onClick={() => navigate(`/user/review/${booking.id}`)}
            className="w-full py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 font-medium"
          >
            Beri Rating
          </button>
        )}

        <button
          onClick={() => navigate('/user/bookings')}
          className="w-full mt-3 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 font-medium"
        >
          Kembali
        </button>
      </main>
    </div>
  )
}
