import { useState } from 'react'
import { VoucherCard } from './KartuVoucher'

interface Voucher {
  id: string
  code: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  minPurchase: number
  validUntil: string
  isActive: boolean
}

interface VoucherListProps {
  vouchers?: Voucher[]
  onUseVoucher?: (voucher: Voucher) => void
  emptyMessage?: string
}

export function VoucherList({ vouchers = [], onUseVoucher, emptyMessage = 'Belum ada voucher' }: VoucherListProps) {
  const [filter, setFilter] = useState<'all' | 'active' | 'expired'>('all')

  const filteredVouchers = vouchers.filter((voucher) => {
    if (filter === 'active') return voucher.isActive
    if (filter === 'expired') return !voucher.isActive
    return true
  })

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 text-sm rounded-lg ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Semua
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-4 py-2 text-sm rounded-lg ${
            filter === 'active'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Aktif
        </button>
        <button
          onClick={() => setFilter('expired')}
          className={`px-4 py-2 text-sm rounded-lg ${
            filter === 'expired'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Kedaluwarsa
        </button>
      </div>

      {filteredVouchers.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredVouchers.map((voucher) => (
            <VoucherCard
              key={voucher.id}
              {...voucher}
              onUse={() => onUseVoucher?.(voucher)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
