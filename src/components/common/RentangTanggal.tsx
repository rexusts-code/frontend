import { useState } from 'react'
import { CalendarIcon } from '../../icons/indeks'

interface DateRangeProps {
  startDate?: string
  endDate?: string
  onRangeChange?: (start: string, end: string) => void
  presets?: { label: string; days: number }[]
}

export function DateRange({ startDate, endDate, onRangeChange, presets = [] }: DateRangeProps) {
  const [localStart, setLocalStart] = useState(startDate || '')
  const [localEnd, setLocalEnd] = useState(endDate || '')

  const handlePreset = (days: number) => {
    const end = new Date()
    const start = new Date()
    start.setDate(start.getDate() - days)

    const startStr = start.toISOString().split('T')[0]
    const endStr = end.toISOString().split('T')[0]

    setLocalStart(startStr)
    setLocalEnd(endStr)
    onRangeChange?.(startStr, endStr)
  }

  return (
    <div className="flex items-center gap-2">
      {presets.length > 0 && (
        <div className="flex gap-1">
          {presets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => handlePreset(preset.days)}
              className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg">
          <CalendarIcon className="w-5 h-5 text-gray-400" />
          <input
            type="date"
            value={localStart}
            onChange={(e) => {
              setLocalStart(e.target.value)
              onRangeChange?.(e.target.value, localEnd)
            }}
            className="text-sm focus:outline-none"
          />
        </div>

        <span className="text-gray-400">-</span>

        <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg">
          <CalendarIcon className="w-5 h-5 text-gray-400" />
          <input
            type="date"
            value={localEnd}
            onChange={(e) => {
              setLocalEnd(e.target.value)
              onRangeChange?.(localStart, e.target.value)
            }}
            className="text-sm focus:outline-none"
          />
        </div>
      </div>
    </div>
  )
}
