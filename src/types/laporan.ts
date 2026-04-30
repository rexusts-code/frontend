export interface DailyReport {
  date: string
  total_bookings: number
  total_revenue: number
  completed_bookings: number
  cancelled_bookings: number
  new_customers: number
  bookings_by_hour: HourlyStats[]
  bookings_by_barber: BarberStats[]
  bookings_by_service: ServiceStats[]
}

export interface MonthlyReport {
  month: number | string
  year: number
  total_bookings: number
  total_revenue: number
  completed_bookings: number
  cancelled_bookings: number
  daily_stats?: DailyStats[]
  top_barbers?: BarberStats[]
  top_services?: ServiceStats[]
  new_customers?: number
  returning_customers?: number
  total_customers?: number
  avg_revenue_per_booking?: number
}

export interface AnnualReport {
  year: number
  total_bookings: number
  total_revenue: number
  monthly_stats: MonthlyStats[]
}

export interface HourlyStats {
  hour: number
  count: number
  revenue: number
}

export interface DailyStats {
  date: string
  count: number
  revenue: number
}

export interface MonthlyStats {
  month: number
  count: number
  revenue: number
}

export interface BarberStats {
  barber_id: number
  barber_name: string
  count: number
  revenue: number
}

export interface ServiceStats {
  service_id: number
  service_name: string
  count: number
  revenue: number
}

export interface ReportFilters {
  date_from?: string
  date_to?: string
  type?: 'daily' | 'weekly' | 'monthly' | 'annual'
}
