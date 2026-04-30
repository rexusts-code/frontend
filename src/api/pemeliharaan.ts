import { client } from './klien'

export const truncateData = async (type: 'bookings' | 'services' | 'barbers' | 'vouchers' | 'notifications' | 'all') => {
  return client.post(`/admin/maintenance/truncate/${type}`)
}
