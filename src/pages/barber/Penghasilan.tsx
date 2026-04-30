import { BarberLayout } from '../../components/layout/TataLetakTukangCukur'
import { CurrencyDollarIcon, ScissorsIcon, CalendarIcon } from '@heroicons/react/24/outline'
import { TrendingUpIcon } from '../../icons/indeks'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getBarberEarnings } from '../../api/tukangCukur'

export default function BarberEarnings() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const r = await getBarberEarnings()
      setData(r.data)
    } catch {
      toast.error('Gagal memuat penghasilan')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (loading) return <BarberLayout title="Penghasilan" subtitle="Ringkasan pendapatan kamu"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></BarberLayout>

  const summary = data?.summary || {}
  const bookings = data?.bookings || []

  return (
    <BarberLayout title="Penghasilan" subtitle="Ringkasan pendapatan kamu">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5">
          <CurrencyDollarIcon className="w-6 h-6 text-[#d4af37] mb-3" />
          <p className="text-xl font-bold text-white">Rp {(summary.total_commission || 0).toLocaleString('id-ID')}</p>
          <p className="text-gray-500 text-xs">Total Komisi</p>
        </div>
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5">
          <ScissorsIcon className="w-6 h-6 text-green-400 mb-3" />
          <p className="text-xl font-bold text-white">{summary.total_jobs || 0}</p>
          <p className="text-gray-500 text-xs">Total Job</p>
        </div>
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5">
          <CalendarIcon className="w-6 h-6 text-blue-400 mb-3" />
          <p className="text-xl font-bold text-white">Rp {(summary.avg_per_job || 0).toLocaleString('id-ID')}</p>
          <p className="text-gray-500 text-xs">Rata-rata/Job (Bruto)</p>
        </div>
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5">
          <TrendingUpIcon className="w-6 h-6 text-green-400 mb-3" />
          <p className="text-xl font-bold text-green-400">{(summary.commission_rate * 100).toFixed(0)}%</p>
          <p className="text-gray-500 text-xs">Rate Komisi</p>
        </div>
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800"><h3 className="text-white font-bold">Riwayat Komisi</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-gray-800 text-left text-xs uppercase text-gray-500"><th className="px-6 py-4">Tgl</th><th className="px-6 py-4">Pelanggan</th><th className="px-6 py-4 text-right">Komisi</th></tr></thead>
            <tbody>
              {bookings.map((j: any) => (
                <tr key={j.id} className="border-b border-gray-800/50 hover:bg-[#0f0f0f]">
                  <td className="px-6 py-4 text-sm text-gray-400">{j.date}</td>
                  <td className="px-6 py-4 text-sm text-white">{j.customer}</td>
                  <td className="px-6 py-4 text-sm text-right text-[#d4af37] font-bold">Rp {(j.commission || 0).toLocaleString('id-ID')}</td>
                </tr>
              ))}
              {bookings.length === 0 && <tr><td colSpan={3} className="px-6 py-8 text-center text-gray-500 text-sm">Tidak ada riwayat</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </BarberLayout>
  )
}
