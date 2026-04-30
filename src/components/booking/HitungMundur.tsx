import React, { useState, useEffect } from 'react'
import { Card } from '../ui/Kartu'
import { Badge } from '../ui/Lencana'

interface CountdownProps {
  targetDate: Date
  padaSelesai?: () => void
  className?: string
}

interface TimeLeft {
  hari: number
  jam: number
  menit: number
  detik: number
}

export const Countdown: React.FC<CountdownProps> = ({
  targetDate,
  padaSelesai,
  className = '',
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    hari: 0,
    jam: 0,
    menit: 0,
    detik: 0,
  })

  useEffect(() => {
    const hitungMundur = () => {
      const sekarang = new Date().getTime()
      const target = new Date(targetDate).getTime()
      const selisih = target - sekarang

      if (selisih <= 0) {
        setTimeLeft({ hari: 0, jam: 0, menit: 0, detik: 0 })
        padaSelesai?.()
        return
      }

      setTimeLeft({
        hari: Math.floor(selisih / (1000 * 60 * 60 * 24)),
        jam: Math.floor((selisih % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        menit: Math.floor((selisih % (1000 * 60 * 60)) / (1000 * 60)),
        detik: Math.floor((selisih % (1000 * 60)) / 1000),
      })
    }

    hitungMundur()
    const interval = setInterval(hitungMundur, 1000)

    return () => clearInterval(interval)
  }, [targetDate, padaSelesai])

  const isSegera = timeLeft.hari === 0 && timeLeft.jam < 2

  return (
    <Card className={className}>
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-lg">⏰</span>
          <h3 className="font-semibold">
            {timeLeft.hari === 0 && timeLeft.jam === 0
              ? 'Segera Mulai!'
              : 'Menuju Waktu Booking'}
          </h3>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {timeLeft.hari > 0 && (
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {String(timeLeft.hari).padStart(2, '0')}
              </div>
              <div className="text-xs text-gray-500 mt-1">Hari</div>
            </div>
          )}
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              {String(timeLeft.jam).padStart(2, '0')}
            </div>
            <div className="text-xs text-gray-500 mt-1">Jam</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              {String(timeLeft.menit).padStart(2, '0')}
            </div>
            <div className="text-xs text-gray-500 mt-1">Menit</div>
          </div>
          <div className="text-center">
            <div
              className={`text-3xl font-bold ${isSegera ? 'text-red-600 animate-pulse' : 'text-blue-600'}`}
            >
              {String(timeLeft.detik).padStart(2, '0')}
            </div>
            <div className="text-xs text-gray-500 mt-1">Detik</div>
          </div>
        </div>

        {isSegera && (
          <Badge
            varian="peringatan"
            anak="Segera dimulai!"
            className="mt-4"
          />
        )}
      </div>
    </Card>
  )
}
