import { client } from './klien'

export function getAdminDashboard() {
  return client.get('/admin/dashboard')
}

export function getUserDashboard() {
  return client.get('/dashboard')
}

export function getBarberDashboard() {
  return client.get('/barber/dashboard')
}

export function getRevenueChart(period?: string) {
  return client.get(`/admin/charts/revenue/${period || ''}`)
}
