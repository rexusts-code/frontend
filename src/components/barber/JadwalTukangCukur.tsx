import { useState } from 'react'

interface TimeSlot {
  time: string
  available: boolean
}

interface DaySchedule {
  date: string
  dayName: string
  slots: TimeSlot[]
}

interface BarberScheduleProps {
  schedules?: DaySchedule[]
  selectedDate?: string
  selectedTime?: string
  onDateSelect?: (date: string) => void
  onTimeSelect?: (time: string) => void
}

export function BarberSchedule({
  schedules = [],
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}: BarberScheduleProps) {
  const [activeTab, setActiveTab] = useState<'date' | 'time'>('date')

  // Generate mock schedules if not provided
  const mockSchedules: DaySchedule[] = schedules.length === 0 ? [
    {
      date: '2026-04-20',
      dayName: 'Besok',
      slots: [
        { time: '09:00', available: true },
        { time: '10:00', available: false },
        { time: '11:00', available: true },
        { time: '13:00', available: true },
        { time: '14:00', available: true },
        { time: '15:00', available: false },
        { time: '16:00', available: true },
      ],
    },
    {
      date: '2026-04-21',
      dayName: 'Selasa',
      slots: [
        { time: '09:00', available: true },
        { time: '10:00', available: true },
        { time: '11:00', available: true },
        { time: '13:00', available: false },
        { time: '14:00', available: true },
        { time: '15:00', available: true },
      ],
    },
  ] : schedules

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Pilih Jadwal</h3>

      <div className="flex gap-2 mb-4 border-b">
        <button
          onClick={() => setActiveTab('date')}
          className={`pb-2 text-sm font-medium ${activeTab === 'date' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        >
          Tanggal
        </button>
        <button
          onClick={() => setActiveTab('time')}
          className={`pb-2 text-sm font-medium ${activeTab === 'time' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
        >
          Jam
        </button>
      </div>

      {activeTab === 'date' && (
        <div className="grid grid-cols-3 gap-2">
          {mockSchedules.map((schedule) => (
            <button
              key={schedule.date}
              onClick={() => onDateSelect?.(schedule.date)}
              className={`p-3 rounded-lg border text-center ${
                selectedDate === schedule.date
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <p className="text-sm font-medium text-gray-900">{schedule.dayName}</p>
              <p className="text-xs text-gray-500">{schedule.date}</p>
              <p className="text-xs text-blue-600 mt-1">{schedule.slots.filter(s => s.available).length} slot</p>
            </button>
          ))}
        </div>
      )}

      {activeTab === 'time' && selectedDate && (
        <div className="grid grid-cols-3 gap-2">
          {mockSchedules
            .find((s) => s.date === selectedDate)
            ?.slots.map((slot) => (
              <button
                key={slot.time}
                onClick={() => onTimeSelect?.(slot.time)}
                disabled={!slot.available}
                className={`py-2 px-3 rounded-lg border text-sm font-medium ${
                  !slot.available
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : selectedTime === slot.time
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {slot.time}
              </button>
            ))}
        </div>
      )}

      {!selectedDate && activeTab === 'time' && (
        <p className="text-sm text-gray-500 text-center py-4">Pilih tanggal terlebih dahulu</p>
      )}
    </div>
  )
}
