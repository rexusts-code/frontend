
export interface DashboardStats {
  total_services: number
  total_users: number
  total_bookings: number
  total_revenue: number
  total_barbers: number
  pending_bookings: number
  completed_bookings: number
  cancelled_bookings: number
  revenue_today: number
  revenue_this_month: number
}

export interface AdminFilters {
  page?: number
  limit?: number
  search?: string
  status?: string
  role?: string
  date_from?: string
  date_to?: string
}

export interface UserStats {
  total: number
  active: number
  blocked: number
  new_this_month: number
}

export interface BookingStats {
  total: number
  pending: number
  confirmed: number
  completed: number
  cancelled: number
}

export interface RevenueStats {
  total: number
  pending: number
  paid: number
  refunded: number
}
