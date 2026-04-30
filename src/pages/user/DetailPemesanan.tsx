import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { useParams, Link } from 'react-router-dom'
import { CalendarIcon, ClockIcon, UserIcon, ScissorsIcon, MapPinIcon, ExclamationTriangleIcon, BanknotesIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../../hooks/indeks'
import { useState, useEffect } from 'react'
import { getBooking } from '../../api/pemesanan'
import { submitRefundInfo } from '../../api/pembayaran'
import type { Booking } from '../../types/indeks'
import toast from 'react-hot-toast'

export default function BookingDetail() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const { id } = useParams()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [loading, setLoading] = useState(true)
  const [refundLoading, setRefundLoading] = useState(false)
  const [refundForm, setRefundForm] = useState({
    refund_bank_name: '',
    refund_account_number: '',
    refund_account_name: ''
  })

  useEffect(() => {
    if (id) {
      getBooking(parseInt(id))
        .then(r => {
          const data = r.data.data ?? r.data;
          setBooking(data);
          if (data.payment) {
            setRefundForm({
              refund_bank_name: data.payment.refund_bank_name || '',
              refund_account_number: data.payment.refund_account_number || '',
              refund_account_name: data.payment.refund_account_name || ''
            });
          }
        })
        .catch(() => toast.error('Gagal memuat detail booking'))
        .finally(() => setLoading(false))
    }
  }, [id])

  const handleRefundSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setRefundLoading(true);
    try {
      await submitRefundInfo(parseInt(id), refundForm);
      toast.success('Informasi rekening refund berhasil disimpan');
      // Refresh data
      const r = await getBooking(parseInt(id));
      setBooking(r.data.data ?? r.data);
    } catch {
      toast.error('Gagal menyimpan informasi refund');
    } finally {
      setRefundLoading(false);
    }
  }

  if (loading) return <UserLayout activePath={ROUTES.USER_HISTORY.replace(':slug', slug)}><div className="flex items-center justify-center py-20 text-gray-500">Memuat...</div></UserLayout>
  if (!booking) return <UserLayout activePath={ROUTES.USER_HISTORY.replace(':slug', slug)}><div className="flex items-center justify-center py-20 text-gray-500">Booking tidak ditemukan</div></UserLayout>

  const hasRefundInfo = booking.payment?.refund_account_number;

  return (
    <UserLayout activePath={ROUTES.USER_HISTORY.replace(':slug', slug)}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <Link to={ROUTES.USER_HISTORY.replace(':slug', slug)} className="text-sm text-gray-400 hover:text-white mb-6 inline-block">&larr; Kembali</Link>
        <h1 className="text-2xl font-bold text-white mb-8">Detail Booking</h1>

        {booking.status === 'cancelled' && (
          <div className="space-y-6 mb-8">
            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex gap-3 items-start">
              <ExclamationTriangleIcon className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-400 font-bold text-sm">Pesanan Dibatalkan</p>
                <p className="text-red-400/70 text-xs">Mohon maaf, pesanan Anda telah dibatalkan oleh admin. Jika Anda sudah melakukan pembayaran, uang Anda akan segera dikembalikan (refund).</p>
                {booking.cancel_reason && (
                  <div className="mt-2 pt-2 border-t border-red-500/10">
                    <p className="text-red-400 text-[10px] uppercase font-bold">Alasan Pembatalan:</p>
                    <p className="text-white text-sm italic">"{booking.cancel_reason}"</p>
                  </div>
                )}
              </div>
            </div>

            {/* Refund Form or Info */}
            <div className="bg-[#111] border border-gray-800 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <BanknotesIcon className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-white font-bold">Informasi Pengembalian Dana</h3>
              </div>

              {!hasRefundInfo ? (
                <form onSubmit={handleRefundSubmit} className="space-y-4">
                  <p className="text-gray-500 text-xs mb-4 leading-relaxed">Silakan lengkapi data rekening Anda di bawah ini agar kami dapat memproses pengembalian dana secepatnya.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase text-gray-500 font-bold mb-1 ml-1">Nama Bank / E-Wallet</label>
                      <input
                        type="text"
                        required
                        placeholder="BCA, Mandiri, OVO, dll"
                        className="w-full px-4 py-2.5 bg-black border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white text-sm"
                        value={refundForm.refund_bank_name}
                        onChange={(e) => setRefundForm({ ...refundForm, refund_bank_name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-gray-500 font-bold mb-1 ml-1">Nomor Rekening / HP</label>
                      <input
                        type="text"
                        required
                        placeholder="1234567xxx"
                        className="w-full px-4 py-2.5 bg-black border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white text-sm font-mono"
                        value={refundForm.refund_account_number}
                        onChange={(e) => setRefundForm({ ...refundForm, refund_account_number: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-gray-500 font-bold mb-1 ml-1">Atas Nama</label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap di rekening"
                      className="w-full px-4 py-2.5 bg-black border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white text-sm"
                      value={refundForm.refund_account_name}
                      onChange={(e) => setRefundForm({ ...refundForm, refund_account_name: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={refundLoading}
                    className="w-full py-3 bg-[#d4af37] text-black font-bold rounded-xl hover:bg-[#b8960c] transition-colors text-sm disabled:opacity-50"
                  >
                    {refundLoading ? 'Menyimpan...' : 'Simpan Data Rekening'}
                  </button>
                </form>
              ) : (
                <div className="bg-black/40 border border-gray-800 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                    <span className="text-gray-500 text-xs">Status Refund</span>
                    <span className="text-yellow-500 text-[10px] font-bold uppercase tracking-widest bg-yellow-500/10 px-2 py-0.5 rounded-full">Menunggu Proses</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><p className="text-gray-600 text-[10px] uppercase font-bold">Bank</p><p className="text-white">{booking.payment?.refund_bank_name}</p></div>
                    <div><p className="text-gray-600 text-[10px] uppercase font-bold">Nomor</p><p className="text-white font-mono">{booking.payment?.refund_account_number}</p></div>
                    <div className="col-span-2"><p className="text-gray-600 text-[10px] uppercase font-bold">Atas Nama</p><p className="text-white">{booking.payment?.refund_account_name}</p></div>
                  </div>
                  <p className="text-[10px] text-gray-500 italic mt-2">*Tim kami akan menghubungi Anda jika ada masalah pada data rekening.</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
          <div className="p-6 bg-[#d4af37]/5 border-b border-[#d4af37]/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#d4af37] flex items-center justify-center"><CalendarIcon className="w-5 h-5 text-black" /></div>
              <div>
                <p className="font-bold text-white uppercase tracking-wider">Booking #{booking.booking_code || booking.id}</p>
                <p className={`text-sm font-medium uppercase tracking-widest mt-0.5 ${booking.status === 'completed' ? 'text-green-400' :
                    booking.status === 'cancelled' ? 'text-red-400' :
                      booking.status === 'confirmed' ? 'text-blue-400' : 'text-yellow-400'
                  }`}>
                  {booking.status === 'pending' ? 'Menunggu Konfirmasi' :
                    booking.status === 'confirmed' ? 'Dikonfirmasi' :
                      booking.status === 'completed' ? 'Selesai' : 'Dibatalkan'}
                </p>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {[
              { icon: <ScissorsIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Layanan', value: booking.service?.name },
              { icon: <UserIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Barber', value: booking.barber?.name },
              { icon: <CalendarIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Tanggal', value: new Date(booking.booking_date || booking.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) },
              { icon: <ClockIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Waktu', value: `${booking.start_time || booking.time} WIB` },
              { icon: <MapPinIcon className="w-5 h-5 text-[#d4af37]" />, label: 'Lokasi', value: 'TheBarber - Pusat' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">{item.icon}<span className="text-gray-500 flex-1 text-sm">{item.label}</span><span className="text-white font-medium text-sm">{item.value}</span></div>
            ))}
          </div>
          <div className="p-6 border-t border-gray-800 flex items-center justify-between bg-black/20">
            <span className="text-gray-400">Total Pembayaran</span>
            <span className="text-[#d4af37] font-bold text-xl font-mono">Rp {(booking.final_price || booking.total_amount || 0).toLocaleString('id-ID')}</span>
          </div>
        </div>

        {/* History Section */}
        {booking.histories && booking.histories.length > 0 && (
          <div className="mt-8">
            <h3 className="text-white font-bold mb-4 ml-1">Riwayat Aktivitas</h3>
            <div className="space-y-4">
              {booking.histories.map((h: any, i: number) => (
                <div key={h.id} className="relative pl-6 pb-4 border-l-2 border-gray-800 last:border-0 last:pb-0">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#d4af37] shadow-lg shadow-[#d4af37]/20 border-2 border-[#111]" />
                  <div className="bg-[#111] border border-gray-800 rounded-xl p-4 ml-2">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-white font-bold text-xs uppercase tracking-wider">{h.action.replace('_', ' ')}</p>
                      <p className="text-gray-600 text-[10px] font-mono">{new Date(h.created_at).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' })}</p>
                    </div>
                    {h.reason && <p className="text-gray-400 text-xs italic">"{h.reason}"</p>}
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] text-gray-600 font-bold uppercase">{h.old_status || 'start'}</span>
                      <span className="text-gray-700 text-xs">→</span>
                      <span className="text-[10px] text-[#d4af37] font-bold uppercase">{h.new_status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </UserLayout>
  )
}
