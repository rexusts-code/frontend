import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { TagIcon, GiftIcon, ClockIcon } from '@heroicons/react/24/outline'
import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { getMyVouchers, claimVoucher } from '../../api/voucher'
import { useAuth } from '../../hooks/indeks'
import type { Voucher } from '../../types/indeks'

export default function MyVouchers() {
  const { user } = useAuth()
  const slug = user?.slug || 'default'
  const activePath = ROUTES.USER_VOUCHERS.replace(':slug', slug)
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [redeemCode, setRedeemCode] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const r = await getMyVouchers()
      setVouchers(r.data.data ?? r.data)
    } catch {
      toast.error('Gagal memuat voucher')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData()
  }, [fetchData])

  const handleRedeem = () => {
    if (!redeemCode.trim()) { toast.error('Masukkan kode voucher'); return }
    claimVoucher(redeemCode)
      .then(() => {
        toast.success('Voucher berhasil ditambahkan!')
        setRedeemCode('')
        fetchData()
      })
      .catch(() => toast.error('Kode voucher tidak valid'))
  }

  if (loading) return <UserLayout activePath={activePath}><div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 flex items-center justify-center"><p className="text-gray-500">Memuat...</p></div></UserLayout>

  return (
    <UserLayout activePath={activePath}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Voucher Saya</h1>
        <p className="text-gray-500 mb-8">Kode promo & voucher diskon</p>

        <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><TagIcon className="w-5 h-5 text-[#d4af37]" /> Tukar Kode Voucher</h2>
          <div className="flex gap-3">
            <input type="text" placeholder="Masukkan kode voucher" value={redeemCode} onChange={(e) => setRedeemCode(e.target.value.toUpperCase())}
              className="flex-1 px-4 py-3 bg-[#111] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]/50 text-white placeholder-gray-600 uppercase transition-colors" />
            <button onClick={handleRedeem} className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all">Tukar</button>
          </div>
        </div>

        {vouchers.length === 0 ? (
          <div className="bg-[#111] border border-gray-800 rounded-2xl px-6 py-8 text-center text-gray-500 text-sm">Belum ada voucher</div>
        ) : (
          <div className="space-y-4">
            {vouchers.map((v) => (
              <div key={v.id} className="bg-[#111] border border-gray-800 rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full -mr-16 -mt-16 group-hover:bg-[#d4af37]/10 transition-all" />
                <div className="w-14 h-14 rounded-2xl bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] flex-shrink-0">
                  <GiftIcon className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-lg font-mono tracking-wider">{v.code}</h3>
                  <p className="text-[#d4af37] font-bold text-sm">
                    {v.discount_type === 'percentage' ? `Diskon ${v.discount_value}%` : `Diskon Rp ${v.discount_value?.toLocaleString('id-ID')}`}
                  </p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><ClockIcon className="w-3.5 h-3.5" />Berlaku s/d {v.valid_until ? new Date(v.valid_until).toLocaleDateString('id-ID') : '—'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </UserLayout>
  )
}
