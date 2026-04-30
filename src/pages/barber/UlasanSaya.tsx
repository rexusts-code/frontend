import { BarberLayout } from '../../components/layout/TataLetakTukangCukur'
import { StarIcon as StarSolid } from '@heroicons/react/24/solid'
import { UserIcon } from '@heroicons/react/24/outline'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getMyReviews } from '../../api/tukangCukur'
import type { Review } from '../../types/indeks'

export default function MyReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const r = await getMyReviews()
      setReviews(r.data.data ?? r.data)
    } catch {
      toast.error('Gagal memuat ulasan')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '—'

  if (loading) return <BarberLayout title="Ulasan" subtitle="Rating dari pelanggan"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></BarberLayout>

  return (
    <BarberLayout title="Ulasan" subtitle="Rating dari pelanggan">
      {reviews.length === 0 ? (
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 text-center text-gray-500">Belum ada ulasan</div>
      ) : (
        <>
          <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 mb-6 text-center">
            <p className="text-4xl font-bold text-white">{avgRating}</p>
            <div className="flex justify-center gap-1 my-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarSolid key={i} className={`w-5 h-5 ${i < Math.round(Number(avgRating)) ? 'text-[#d4af37]' : 'text-gray-700'}`} />
              ))}
            </div>
            <p className="text-gray-500 text-sm">{reviews.length} ulasan</p>
          </div>

          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="bg-[#111] border border-gray-800 rounded-2xl p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#b8960c]/10 flex items-center justify-center flex-shrink-0">
                    <UserIcon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium text-sm">{r.user?.name ?? '—'}</p>
                        <p className="text-gray-500 text-xs">{r.booking?.service?.name ?? '—'} — {r.created_at ? new Date(r.created_at).toLocaleDateString('id-ID') : '—'}</p>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <StarSolid key={i} className={`w-3.5 h-3.5 ${i < r.rating ? 'text-[#d4af37]' : 'text-gray-800'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm italic">"{r.comment}"</p>
              </div>
            ))}
          </div>
        </>
      )}
    </BarberLayout>
  )
}
