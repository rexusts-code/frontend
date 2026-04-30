export interface ChartDataProps {
  labels: string[]
  datasets: ChartDataset[]
}

export interface ChartDataset {
  label: string
  data: number[]
  backgroundColor?: string | string[]
  borderColor?: string | string[]
  fill?: boolean
  tension?: number
}

export interface RevenueChartData {
  period: string
  labels: string[]
  revenue: number[]
  bookings: number[]
}

export interface BookingChartData {
  labels: string[]
  pending: number[]
  confirmed: number[]
  completed: number[]
  cancelled: number[]
}

export interface BarberPerformanceData {
  barber_id: number
  barber_name: string
  bookings: number
  revenue: number
  rating: number
}
