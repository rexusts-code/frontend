import { useState } from 'react'
import { StarIcon } from '../../icons/indeks'

interface ReviewFormProps {
  bookingId: string
  barberId: string
  barberName: string
  onSubmit: (data: { rating: number; comment: string }) => void
  onCancel: () => void
}

export function ReviewForm({ bookingId: _bookingId, barberId: _barberId, barberName, onSubmit, onCancel }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) return
    onSubmit({ rating, comment })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-center py-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Beri Rating untuk {barberName}</h3>
        <p className="text-sm text-gray-500">Bagaimana pengalaman Anda?</p>
      </div>

      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            className="focus:outline-none transition-transform hover:scale-110"
          >
            <StarIcon
              className={`w-10 h-10 ${
                star <= (hoveredRating || rating) ? 'text-yellow-400' : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>

      {rating > 0 && (
        <p className="text-center text-sm text-gray-600">
          {rating === 1 && 'Sangat tidak puas'}
          {rating === 2 && 'Tidak puas'}
          {rating === 3 && 'Cukup puas'}
          {rating === 4 && 'Puas'}
          {rating === 5 && 'Sangat puas'}
        </p>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Komentar (opsional)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          placeholder="Ceritakan pengalaman Anda..."
          className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Nanti
        </button>
        <button
          type="submit"
          disabled={rating === 0}
          className="flex-1 px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          Kirim Review
        </button>
      </div>
    </form>
  )
}
