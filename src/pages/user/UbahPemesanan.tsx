import { useState, useEffect } from 'react'
import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { useParams, useNavigate } from 'react-router-dom'
import { CalendarIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { updateBooking, getBooking, getOccupiedSlots } from '../../api/pemesanan'
import { useAuth } from '../../hooks/indeks'

const timeSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']

export default function EditBooking() {
  const { user } = useAuth()
  const { id } = useParams()
  const navigate = useNavigate()
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [time, setTime] = useState('')
  const [loading, setLoading] = useState(false)
  const [occupiedSlots, setOccupiedSlots] = useState<string[]>([])
  const [barberId, setBarberId] = useState<number | null>(null)
  const [originalTime, setOriginalTime] = useState('')
  const [originalDate, setOriginalDate] = useState('')

  useEffect(() => {
    if (id) {
      getBooking(Number(id)).then(r => {
        const b = r.data
        setBarberId(b.barber_id)
        setDate(b.booking_date)
        setTime(b.time)
        setOriginalTime(b.time)
        setOriginalDate(b.booking_date)
      })
    }
  }, [id])

  useEffect(() => {
    if (barberId && date) {
      getOccupiedSlots(barberId, date).then(r => setOccupiedSlots(r.data))
    }
  }, [barberId, date])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (!id) return
      await updateBooking(Number(id), { date: date, time: time })
      toast.success('Booking diperbarui')
      navigate(ROUTES.USER_HISTORY.replace(':slug', user?.slug || 'default'))
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal mengubah booking')
    } finally {
      setLoading(false)
    }
  }

  return (
    <UserLayout activePath={ROUTES.USER_HISTORY.replace(':slug', user?.slug || 'default')}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Edit Booking #{id}</h1>
        <p className="text-gray-500 mb-8">Ubah tanggal dan waktu booking</p>

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Tanggal Baru</label>
            <div className="relative">
              <CalendarIcon className="w-5 h-5 text-gray-600 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="date" value={date} min={new Date().toISOString().split('T')[0]} onChange={(e) => setDate(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-[#111] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]/50 text-white transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Waktu Baru</label>
            <div className="grid grid-cols-5 gap-2">
              {timeSlots.map((t) => {
                const isOccupied = occupiedSlots.includes(t) && (t !== originalTime || date !== originalDate);
                return (
                  <button key={t} type="button" 
                    onClick={() => !isOccupied && setTime(t)}
                    disabled={isOccupied}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      time === t ? 'bg-[#d4af37] text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]' : 
                      isOccupied ? 'bg-red-500/10 border border-red-500/20 text-red-500/30 cursor-not-allowed' :
                      'bg-[#111] border border-gray-800 text-gray-400 hover:border-[#d4af37]/50'
                    }`}>
                    {t}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex gap-4">
            <button type="button" onClick={() => navigate(-1)} className="flex-1 py-3 border border-gray-700 text-white font-semibold rounded-xl hover:border-gray-600 transition-colors">Batal</button>
            <button type="submit" disabled={loading} className="flex-1 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all disabled:opacity-50">
              {loading ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    </UserLayout>
  )
}
