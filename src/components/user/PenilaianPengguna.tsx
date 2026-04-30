import { StarIcon } from '../../icons/indeks'

interface UserRatingProps {
  averageRating: number
  totalReviews: number
  showBreakdown?: boolean
  breakdown?: { 5: number; 4: number; 3: number; 2: number; 1: number }
}

export function UserRating({ averageRating, totalReviews, showBreakdown = false, breakdown }: UserRatingProps) {
  const roundedRating = Math.round(averageRating * 10) / 10

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-6">
        <div className="text-center">
          <div className="text-5xl font-bold text-gray-900">{roundedRating}</div>
          <div className="flex justify-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                className={`w-5 h-5 ${
                  star <= Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-500">{totalReviews} ulasan</p>
        </div>

        {showBreakdown && breakdown && (
          <div className="flex-1 space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = breakdown[stars as keyof typeof breakdown] || 0
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0
              return (
                <div key={stars} className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 w-3">{stars}</span>
                  <StarIcon className="w-3 h-3 text-yellow-400" />
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-8 text-right">{count}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
