import { StarIcon, HeartIcon } from '../../icons/indeks'

interface Barber {
  id: string
  name: string
  avatar?: string
  specialization: string[]
  rating: number
  totalReviews: number
  price: number
  isAvailable: boolean
}

interface BarberCardProps {
  barber: Barber
  onClick?: () => void
  onFavorite?: () => void
  isFavorite?: boolean
}

export function BarberCard({ barber, onClick, onFavorite, isFavorite = false }: BarberCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="relative">
        {barber.avatar ? (
          <img src={barber.avatar} alt={barber.name} className="w-full h-48 object-cover" />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
            <span className="text-6xl">💈</span>
          </div>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation()
            onFavorite?.()
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <HeartIcon className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} />
        </button>

        {!barber.isAvailable && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="px-4 py-2 bg-white text-gray-900 rounded-full text-sm font-medium">
              Tidak Tersedia
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg">{barber.name}</h3>

        <div className="flex flex-wrap gap-2 mt-2">
          {barber.specialization.slice(0, 3).map((spec, index) => (
            <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
              {spec}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1">
            <StarIcon className="w-4 h-4 text-yellow-400" />
            <span className="font-medium text-gray-900">{barber.rating}</span>
            <span className="text-sm text-gray-500">({barber.totalReviews})</span>
          </div>
          <span className="font-semibold text-blue-600">Rp {barber.price.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}
