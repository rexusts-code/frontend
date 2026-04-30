import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { PrinterIcon, CalendarIcon, UserIcon, ScissorsIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/outline'
import { useParams } from 'react-router-dom'
import { useSettings } from '../../hooks/indeks'


export default function InvoiceDetail() {
  const { id } = useParams()
  const { settings } = useSettings()
  const invoice = {
    id: id || 'INV-20260420-001',
    bookingRef: '#BK-20260420-001',
    customer: 'Ahmad Fauzi',
    service: 'Haircut',
    barber: 'Andi Barber',
    date: '2026-04-20',
    time: '10:00',
    price: 50000,
    tax: 5000,
    discount: 0,
    total: 55000,
    status: 'paid',
    method: 'QRIS',
    location: `${settings.shop_name || 'TheBarber'} - ${settings.shop_address || 'Jl. Raya Utama No. 123, Jakarta'}`,
  }

  const handlePrint = () => window.print()

  return (
    <UserLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Invoice</h1>
            <p className="text-gray-500 text-sm font-mono">{invoice.id}</p>
          </div>
          <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 border border-gray-700 text-gray-400 rounded-xl hover:text-white hover:border-gray-600 transition-colors">
            <PrinterIcon className="w-4 h-4" /> Cetak
          </button>
        </div>

        <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
          {/* Status */}
          <div className="p-6 bg-green-500/5 border-b border-green-500/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center"><ScissorsIcon className="w-5 h-5 text-green-400" /></div>
              <div><p className="font-bold text-white">Lunas</p><p className="text-gray-500 text-sm">Booking {invoice.bookingRef}</p></div>
            </div>
          </div>

          {/* Details */}
          <div className="p-6 space-y-4">
            {[
              { icon: <UserIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Pelanggan', value: invoice.customer },
              { icon: <ScissorsIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Layanan', value: invoice.service },
              { icon: <UserIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Barber', value: invoice.barber },
              { icon: <CalendarIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Tanggal', value: invoice.date },
              { icon: <ClockIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Waktu', value: invoice.time },
              { icon: <MapPinIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Lokasi', value: invoice.location },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">{item.icon}<span className="text-gray-500 flex-1">{item.label}</span><span className="text-white font-medium text-sm">{item.value}</span></div>
            ))}
          </div>

          {/* Breakdown */}
          <div className="px-6 py-4 border-t border-gray-800 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span className="text-white">Rp {invoice.price.toLocaleString('id-ID')}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Pajak (10%)</span><span className="text-white">Rp {invoice.tax.toLocaleString('id-ID')}</span></div>
            {invoice.discount > 0 && <div className="flex justify-between text-sm"><span className="text-gray-500">Diskon</span><span className="text-green-400">-Rp {invoice.discount.toLocaleString('id-ID')}</span></div>}
            <div className="flex justify-between pt-2 border-t border-gray-800"><span className="text-gray-400 font-semibold">Total</span><span className="text-[#d4af37] font-bold text-xl">Rp {invoice.total.toLocaleString('id-ID')}</span></div>
          </div>

          {/* Payment info */}
          <div className="px-6 py-4 bg-[#0a0a0a] border-t border-gray-800">
            <p className="text-sm text-gray-500">Dibayar via <span className="text-white font-medium">{invoice.method}</span></p>
          </div>
        </div>
      </div>
    </UserLayout>
  )
}
