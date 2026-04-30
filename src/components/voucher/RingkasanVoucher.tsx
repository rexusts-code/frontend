interface VoucherSummaryProps {
  code: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  originalTotal: number
  discountedTotal: number
  onRemove?: () => void
}

export function VoucherSummary({
  code,
  discountType,
  discountValue,
  originalTotal,
  discountedTotal,
  onRemove,
}: VoucherSummaryProps) {
  const discountAmount = originalTotal - discountedTotal
  const discountLabel = discountType === 'percentage'
    ? `${discountValue}%`
    : `Rp ${discountValue.toLocaleString()}`

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 text-xs font-bold bg-green-600 text-white rounded">
            {code}
          </span>
          <span className="text-sm text-green-800">{discountLabel} OFF</span>
        </div>
        {onRemove && (
          <button
            onClick={onRemove}
            className="text-sm text-red-600 hover:text-red-700"
          >
            Hapus
          </button>
        )}
      </div>

      <div className="space-y-1 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>Rp {originalTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-green-600">
          <span>Diskon</span>
          <span>- Rp {discountAmount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between font-semibold text-gray-900 pt-2 border-t border-green-200">
          <span>Total</span>
          <span>Rp {discountedTotal.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}
