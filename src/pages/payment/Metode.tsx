import { Link } from 'react-router-dom'

export function Methods() {
  const methods = [
    {
      id: 'qris',
      name: 'QRIS',
      description: 'Scan QR code untuk bayar',
      icon: '📱',
      fee: 'Rp 0',
    },
    {
      id: 'bca',
      name: 'BCA Transfer',
      description: 'Transfer ke rekening BCA',
      icon: '🏦',
      fee: 'Rp 0',
    },
    {
      id: 'mandiri',
      name: 'Mandiri Transfer',
      description: 'Transfer ke rekening Mandiri',
      icon: '🏦',
      fee: 'Rp 0',
    },
    {
      id: 'gopay',
      name: 'GoPay',
      description: 'Bayar dengan GoPay',
      icon: '💳',
      fee: 'Rp 0',
    },
    {
      id: 'ovo',
      name: 'OVO',
      description: 'Bayar dengan OVO',
      icon: '💳',
      fee: 'Rp 0',
    },
    {
      id: 'dana',
      name: 'DANA',
      description: 'Bayar dengan DANA',
      icon: '💳',
      fee: 'Rp 0',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Metode Pembayaran</h1>

        <div className="space-y-3">
          {methods.map((method) => (
            <Link
              key={method.id}
              to={`/payment?method=${method.id}`}
              className="block bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-blue-600 transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{method.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{method.name}</h3>
                  <p className="text-sm text-gray-500">{method.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-600">{method.fee}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Link
          to="/"
          className="block w-full mt-6 py-3 text-center text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 font-medium"
        >
          Kembali
        </Link>
      </div>
    </div>
  )
}
