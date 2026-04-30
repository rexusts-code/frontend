interface VoucherCardProps {
  code: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  minPurchase: number
  validUntil: string
  isActive: boolean
  onUse?: () => void
}

export function VoucherCard({
  code,
  discountType,
  discountValue,
  minPurchase,
  validUntil,
  isActive,
  onUse,
}: VoucherCardProps) {
  const discountLabel = discountType === 'percentage'
    ? `${discountValue}%`
    : `Rp ${discountValue.toLocaleString()}`

  return (
    <div className={`rounded-xl p-4 border-2 ${isActive ? 'border-blue-200 bg-gradient-to-r from-blue-50 to-white' : 'border-gray-200 bg-gray-50'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-1 text-xs font-bold bg-blue-600 text-white rounded">
              {code}
            </span>
            {!isActive && (
              <span className="px-2 py-1 text-xs bg-gray-300 text-gray-600 rounded">
                Tidak Aktif
              </span>
            )}
          </div>

          <p className="text-2xl font-bold text-blue-600 mb-1">{discountLabel}</p>
          <p className="text-sm text-gray-600">
            Min. belanja Rp {minPurchase.toLocaleString()}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Berlaku s/d {validUntil}
          </p>
        </div>

        {isActive && onUse && (
          <button
            onClick={onUse}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Gunakan
          </button>
        )}
      </div>
    </div>
  )
}
