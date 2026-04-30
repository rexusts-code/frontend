interface BookingCardProps {
  id: string
  serviceName: string
  barberName: string
  date: string
  time: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  total: number
  location?: string
  onReschedule?: () => void
  onCancel?: () => void
}

export function BookingCard({
  serviceName,
  barberName,
  date,
  time,
  status,
  total,
  location,
  onReschedule,
  onCancel,
}: BookingCardProps) {
  const statusLabels = {
    pending: 'Menunggu Konfirmasi',
    confirmed: 'Dikonfirmasi',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  }

  const canReschedule = ['pending', 'confirmed'].includes(status)
  const canCancel = ['pending', 'confirmed'].includes(status)

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{serviceName}</h3>
          <p className="text-sm text-gray-500">{barberName}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[status]}`}>
          {statusLabels[status]}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="text-gray-400">📅</span>
          {date}, {time}
        </div>
        {location && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="text-gray-400">📍</span>
            {location}
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="text-gray-400">💰</span>
          Rp {total.toLocaleString()}
        </div>
      </div>

      {(canReschedule || canCancel) && (
        <div className="flex gap-2 pt-3 border-t">
          {canReschedule && (
            <button
              onClick={onReschedule}
              className="flex-1 px-4 py-2 text-sm text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
            >
              Reschedule
            </button>
          )}
          {canCancel && (
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2 text-sm text-red-600 bg-red-50 rounded-md hover:bg-red-100"
            >
              Batalkan
            </button>
          )}
        </div>
      )}
    </div>
  )
}
