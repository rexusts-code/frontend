import { StarIcon } from '../../icons/indeks'

interface Review {
  id: string
  customerName: string
  customerAvatar?: string
  rating: number
  comment: string
  date: string
  serviceName: string
}

interface BarberRatingProps {
  reviews: Review[]
  averageRating: number
  totalReviews: number
}

export function BarberRating({ reviews, averageRating: _averageRating, totalReviews }: BarberRatingProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Rating & Ulasan</h3>
        <span className="text-sm text-gray-500">{totalReviews} ulasan</span>
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>Belum ada ulasan</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="border-b pb-4 last:border-0">
              <div className="flex items-center gap-3 mb-2">
                {review.customerAvatar ? (
                  <img src={review.customerAvatar} alt={review.customerName} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-medium">
                    {review.customerName.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-medium text-gray-900">{review.customerName}</p>
                  <p className="text-xs text-gray-500">{review.serviceName} • {review.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon
                    key={star}
                    className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>

              <p className="text-gray-600 text-sm">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
