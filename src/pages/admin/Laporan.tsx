import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { useState, useEffect, useCallback } from 'react'
import { ArrowDownTrayIcon } from '../../icons/indeks'
import { CalendarIcon, UsersIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { getMonthlyReport, exportReport } from '../../api/laporan'
import type { MonthlyReport } from '../../types/indeks'

const tabs = ['Booking', 'Pelanggan', 'Pendapatan']

export default function Reports() {
  const [activeTab, setActiveTab] = useState('Booking')
  const [reportData, setReportData] = useState<MonthlyReport[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const r = await getMonthlyReport()
      const d = r.data.data ?? r.data
      setReportData(Array.isArray(d) ? d : [d])
    } catch {
      toast.error('Gagal memuat laporan')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const handleExport = () => {
    const type = activeTab === 'Booking' ? 'booking' : activeTab === 'Pelanggan' ? 'monthly' : 'payment'
    exportReport(type, 'pdf')
      .then(r => {
        const url = window.URL.createObjectURL(new Blob([r.data], { type: 'application/pdf' }))
        const a = document.createElement('a')
        a.href = url
        a.download = `laporan-${type}-${new Date().toISOString().split('T')[0]}.pdf`
        a.click()
        toast.success('Laporan PDF berhasil diunduh')
      })
      .catch(() => toast.error('Gagal export PDF'))
  }

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

  const getMonthLabel = (m: number | string) => {
    const idx = typeof m === 'string' ? parseInt(m) - 1 : m - 1
    return monthNames[idx] ?? String(m)
  }

  if (loading) return <AdminLayout title="Laporan" subtitle="Analisis performa bisnis"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></AdminLayout>

  return (
    <AdminLayout title="Laporan" subtitle="Analisis performa bisnis">
      {/* Quick Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400"><CalendarIcon className="w-5 h-5" /></div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Booking</p>
          </div>
          <p className="text-2xl font-bold text-white">{reportData.reduce((s, d) => s + (d.total_bookings ?? 0), 0)}</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400"><UsersIcon className="w-5 h-5" /></div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Pelanggan Baru</p>
          </div>
          <p className="text-2xl font-bold text-white">{reportData.reduce((s, d) => s + (d.new_customers ?? 0), 0)}</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]"><CurrencyDollarIcon className="w-5 h-5" /></div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Pendapatan</p>
          </div>
          <p className="text-2xl font-bold text-white">Rp {(reportData.reduce((s, d) => s + (d.total_revenue ?? 0), 0) / 1000000).toFixed(1)}jt</p>
        </div>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden shadow-lg">
        <div className="flex border-b border-white/5">
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`flex-1 py-4 text-sm font-bold transition-colors ${activeTab === t ? 'text-[#d4af37] border-b-2 border-[#d4af37] bg-[#d4af37]/5' : 'text-gray-500 hover:text-white'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="p-6">
          <table className="w-full">
            <thead><tr className="bg-[#d4af37] text-left text-[10px] uppercase text-white tracking-widest font-bold">
              <th className="px-6 py-4">Bulan</th>
              {activeTab === 'Booking' && <>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4 hidden sm:table-cell">Selesai</th>
                <th className="px-6 py-4 hidden sm:table-cell">Batal</th>
              </>}
              {activeTab === 'Pelanggan' && <>
                <th className="px-6 py-4">Baru</th>
                <th className="px-6 py-4 hidden sm:table-cell">Lama</th>
                <th className="px-6 py-4 hidden sm:table-cell">Total</th>
              </>}
              {activeTab === 'Pendapatan' && <>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4 hidden sm:table-cell">Avg/Booking</th>
              </>}
            </tr></thead>
            <tbody>
              {reportData.map((d, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                  <td className="px-6 py-4 text-white font-medium text-sm">{getMonthLabel(d.month)}</td>
                  {activeTab === 'Booking' && <>
                    <td className="px-6 py-4 text-sm text-gray-400">{d.total_bookings}</td>
                    <td className="px-6 py-4 text-sm text-green-400 hidden sm:table-cell">{d.completed_bookings}</td>
                    <td className="px-6 py-4 text-sm text-red-400 hidden sm:table-cell">{d.cancelled_bookings}</td>
                  </>}
                  {activeTab === 'Pelanggan' && <>
                    <td className="px-6 py-4 text-sm text-blue-400">{d.new_customers ?? 0}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 hidden sm:table-cell">{d.returning_customers ?? 0}</td>
                    <td className="px-6 py-4 text-sm text-white font-medium hidden sm:table-cell">{d.total_customers ?? 0}</td>
                  </>}
                  {activeTab === 'Pendapatan' && <>
                    <td className="px-6 py-4 text-sm text-[#d4af37] font-bold">Rp {(d.total_revenue / 1000000).toFixed(1)}jt</td>
                    <td className="px-6 py-4 text-sm text-gray-500 hidden sm:table-cell">Rp {(d.avg_revenue_per_booking ?? 0).toLocaleString('id-ID')}</td>
                  </>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <button onClick={handleExport} className="flex items-center gap-2 px-5 py-3 border border-[#d4af37] text-[#d4af37] font-medium rounded-xl hover:bg-[#d4af37]/10 transition-colors shadow-lg shadow-[#d4af37]/5">
          <ArrowDownTrayIcon className="w-5 h-5" /> Export PDF
        </button>
      </div>
    </AdminLayout>
  )
}
