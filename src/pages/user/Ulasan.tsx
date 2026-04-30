import { useState } from 'react'
import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { useNavigate } from 'react-router-dom'
import { StarIcon } from '@heroicons/react/24/solid'
import { StarIcon as StarOutline } from '@heroicons/react/24/outline'
import { useAuth } from '../../hooks/indeks'
import toast from 'react-hot-toast'

export default function Review() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const navigate = useNavigate()
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)

  const booking = { service: 'Haircut', barber: 'Andi Barber', date: '20 Apr 2026' }

  const handleSubmit = async () => {
    if (rating === 0) { toast.error('Berikan rating terlebih dahulu'); return }
    setLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 1000))
      toast.success('Terima kasih atas ulasan kamu!')
      navigate(ROUTES.USER_HISTORY.replace(':slug', slug))
    } catch {
      toast.error('Gagal mengirim ulasan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <UserLayout activePath={ROUTES.USER_HISTORY.replace(':slug', slug)}>
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Beri Ulasan</h1>
        <p className="text-gray-500 mb-8">Bagaimana pengalaman kamu?</p>

        {/* Booking info */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">{booking.service} — {booking.barber}</span>
            <span className="text-gray-500">{booking.date}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 mb-6 text-center">
          <h2 className="text-lg font-bold text-white mb-4">Rating</h2>
          <div className="flex justify-center gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} onClick={() => setRating(i)} onMouseEnter={() => setHoverRating(i)} onMouseLeave={() => setHoverRating(0)}
                className="transition-transform hover:scale-110">
                {(hoverRating || rating) >= i ? (
                  <StarIcon className="w-10 h-10 text-[#d4af37]" />
                ) : (
                  <StarOutline className="w-10 h-10 text-gray-700" />
                )}
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-[#d4af37] font-medium">
              {rating === 5 ? 'Luar Biasa!' : rating === 4 ? 'Sangat Bagus!' : rating === 3 ? 'Cukup Bagus' : rating === 2 ? 'Kurang' : 'Buruk'}
            </p>
          )}
        </div>

        {/* Comment */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4">Komentar</h2>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={4} placeholder="Ceritakan pengalaman kamu..."
            className="w-full px-4 py-3 bg-[#111] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600 transition-colors resize-none" />
        </div>

        {/* Submit */}
        <button onClick={handleSubmit} disabled={loading}
          className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all disabled:opacity-50 text-lg">
          {loading ? 'Mengirim...' : 'Kirim Ulasan'}
        </button>
      </div>
    </UserLayout>
  )
}
