import { client } from './klien'

export interface ReportFilters {
  date?: string
  month?: number
  year?: number
  type?: 'daily' | 'monthly' | 'annual'
}

export function getDailyReport(date?: string) {
  return client.get(`/admin/reports/daily/${date || ''}`)
}

export function getMonthlyReport(month?: number, year?: number) {
  return client.get(`/admin/reports/monthly/${month || ''}/${year || ''}`)
}

export function getAnnualReport(year?: number) {
  return client.get(`/admin/reports/yearly/${year || ''}`)
}

export function exportReport(type?: string, format: 'excel' | 'pdf' = 'pdf', start?: string, end?: string) {
  return client.get('/admin/reports/export', {
    params: { report_type: type, format, start, end },
    responseType: 'blob',
  })
}
