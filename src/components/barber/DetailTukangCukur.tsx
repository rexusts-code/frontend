import { StarIcon } from '../../icons/indeks';
import { ClockIcon, MapPinIcon, PhoneIcon } from '../../icons/indeks';

interface Barber {
  id: string;
  name: string;
  avatar?: string;
  specialization: string[];
  rating: number;
  totalReviews: number;
  bio: string;
  experience: number;
  location: string;
  phone: string;
}

interface BarberDetailProps {
  barber: Barber;
  onBookNow?: () => void;
}

export function BarberDetail({ barber, onBookNow }: BarberDetailProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="relative h-64">
        {barber.avatar ? (
          <img
            src={barber.avatar}
            alt={barber.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
            <span className="text-8xl">💈</span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
          <h1 className="text-2xl font-bold text-white">{barber.name}</h1>
          <div className="flex items-center gap-2 text-white mt-1">
            <StarIcon className="w-5 h-5 text-yellow-400" />
            <span className="font-medium">{barber.rating}</span>
            <span className="text-gray-300">
              ({barber.totalReviews} ulasan)
            </span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {barber.specialization.map((spec, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-full"
            >
              {spec}
            </span>
          ))}
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-gray-600">
            <ClockIcon className="w-5 h-5 text-gray-400" />
            <span>{barber.experience} tahun pengalaman</span>
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <MapPinIcon className="w-5 h-5 text-gray-400" />
            <span>{barber.location}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <PhoneIcon className="w-5 h-5 text-gray-400" />
            <span>{barber.phone}</span>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-2">Tentang</h3>
          <p className="text-gray-600">{barber.bio}</p>
        </div>

        <button
          onClick={onBookNow}
          className="w-full py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 font-medium transition-colors"
        >
          Booking Sekarasng
        </button>
      </div>
    </div>
  );
}
