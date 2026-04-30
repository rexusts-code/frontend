import { BarberLayout } from '../../components/layout/TataLetakTukangCukur'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { updateBarberSchedule, getBarbers } from '../../api/tukangCukur'
import { useAuth } from '../../hooks/indeks'

const daysMap = [
  { name: 'Senin', value: 1 },
  { name: 'Selasa', value: 2 },
  { name: 'Rabu', value: 3 },
  { name: 'Kamis', value: 4 },
  { name: 'Jumat', value: 5 },
  { name: 'Sabtu', value: 6 },
  { name: 'Minggu', value: 0 },
]

export default function Schedule() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [schedule, setSchedule] = useState<Record<number, { active: boolean; start: string; end: string }>>({
    1: { active: true, start: '09:00', end: '20:00' },
    2: { active: true, start: '09:00', end: '20:00' },
    3: { active: true, start: '09:00', end: '20:00' },
    4: { active: true, start: '09:00', end: '20:00' },
    5: { active: true, start: '09:00', end: '20:00' },
    6: { active: true, start: '08:00', end: '21:00' },
    0: { active: false, start: '09:00', end: '18:00' },
  })

  useEffect(() => {
    const fetchCurrentSchedule = async () => {
      try {
        // We need to find the barber ID for the current user
        const r = await getBarbers()
        const me = r.data.find((b: any) => b.user_id === user?.id)
        if (me && me.schedules) {
          const newSched = { ...schedule }
          me.schedules.forEach((s: any) => {
            newSched[s.day_of_week] = {
              active: !s.is_off,
              start: s.start_time?.substring(0, 5) || '09:00',
              end: s.end_time?.substring(0, 5) || '20:00',
            }
          })
          setSchedule(newSched)
        }
      } catch (err) {
        console.error(err)
      }
    }
    if (user) fetchCurrentSchedule()
  }, [user])

  const toggleDay = (dayVal: number) => {
    setSchedule((prev) => ({ ...prev, [dayVal]: { ...prev[dayVal], active: !prev[dayVal].active } }))
  }

  const updateHour = (dayVal: number, field: 'start' | 'end', value: string) => {
    setSchedule((prev) => ({ ...prev, [dayVal]: { ...prev[dayVal], [field]: value } }))
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      const payload = Object.entries(schedule).map(([day, data]) => ({
        day_of_week: parseInt(day),
        start_time: data.start,
        end_time: data.end,
        is_off: !data.active,
      }))

      await updateBarberSchedule('me', payload)
      toast.success('Jadwal berhasil disimpan')
    } catch (err) {
      toast.error('Gagal menyimpan jadwal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <BarberLayout title="Jadwal" subtitle="Atur ketersediaan jadwal kamu">
      <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800">
          <h2 className="font-bold text-white">Jadwal Kerja Mingguan</h2>
        </div>
        <div className="divide-y divide-gray-800/50">
          {daysMap.map((day) => {
            const s = schedule[day.value]
            return (
              <div key={day.value} className="px-6 py-4 flex items-center gap-4">
                <button onClick={() => toggleDay(day.value)}
                  className={`w-12 h-6 rounded-full transition-colors flex-shrink-0 ${s.active ? 'bg-[#d4af37]' : 'bg-gray-700'}`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${s.active ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
                <span className={`w-20 font-medium text-sm ${s.active ? 'text-white' : 'text-gray-600'}`}>{day.name}</span>
                {s.active ? (
                  <div className="flex items-center gap-3">
                    <input type="time" value={s.start} onChange={(e) => updateHour(day.value, 'start', e.target.value)}
                      className="px-3 py-2 bg-[#0a0a0a] border border-gray-800 rounded-lg focus:border-[#d4af37] focus:outline-none text-white text-sm" />
                    <span className="text-gray-500">—</span>
                    <input type="time" value={s.end} onChange={(e) => updateHour(day.value, 'end', e.target.value)}
                      className="px-3 py-2 bg-[#0a0a0a] border border-gray-800 rounded-lg focus:border-[#d4af37] focus:outline-none text-white text-sm" />
                  </div>
                ) : (
                  <span className="text-gray-600 text-sm">Libur</span>
                )}
              </div>
            )
          })}
        </div>
        <div className="px-6 py-4 border-t border-gray-800">
          <button onClick={handleSave} disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all disabled:opacity-50">
            {loading ? 'Menyimpan...' : 'Simpan Jadwal'}
          </button>
        </div>
      </div>
    </BarberLayout>
  )
}
