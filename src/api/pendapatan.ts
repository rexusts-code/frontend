import { client } from './klien'

export function getIncomes(page = 1) {
  return client.get('/admin/incomes', { params: { page } })
}

export function createManualIncome(data: { amount: number, description: string, date: string }) {
  return client.post('/admin/incomes', data)
}

export function deleteIncome(id: number) {
  return client.delete(`/admin/incomes/${id}`)
}
