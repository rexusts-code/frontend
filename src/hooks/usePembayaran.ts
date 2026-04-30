import { useState, useCallback } from 'react'
import {
  getPayments,
  getPayment,
  createPayment,
  getPaymentStatus,
  confirmPayment,
  rejectPayment,
  refundPayment,
  getPendingPayments,
  type CreatePayment,
} from '../api/pembayaran'

interface Payment {
  id: number
  booking_id: number
  amount: number
  status: string
  payment_method: string
  paid_at?: string
  created_at: string
}

interface UsePaymentReturn {
  payments: Payment[]
  payment: Payment | null
  loading: boolean
  error: string | null
  fetchPayments: () => Promise<void>
  fetchPayment: (id: number) => Promise<void>
  fetchPending: () => Promise<void>
  create: (bookingId: number, data: CreatePayment) => Promise<void>
  checkStatus: (bookingId: number) => Promise<void>
  confirm: (id: number) => Promise<void>
  reject: (id: number) => Promise<void>
  refund: (id: number) => Promise<void>
}

export function usePayment(): UsePaymentReturn {
  const [payments, setPayments] = useState<Payment[]>([])
  const [payment, setPayment] = useState<Payment | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPayments = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getPayments()
      setPayments(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch payments'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchPayment = useCallback(async (id: number) => {
    setLoading(true)
    try {
      const { data } = await getPayment(id)
      setPayment(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch payment'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchPending = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getPendingPayments()
      setPayments(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch pending payments'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const create = useCallback(async (bookingId: number, data: CreatePayment) => {
    setLoading(true)
    try {
      await createPayment(bookingId, data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create payment'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const checkStatus = useCallback(async (bookingId: number) => {
    setLoading(true)
    try {
      const { data } = await getPaymentStatus(bookingId)
      setPayment(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to check status'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const confirm = useCallback(async (id: number) => {
    setLoading(true)
    try {
      await confirmPayment(id)
      await fetchPayments()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to confirm payment'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchPayments])

  const reject = useCallback(async (id: number) => {
    setLoading(true)
    try {
      await rejectPayment(id)
      await fetchPayments()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to reject payment'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchPayments])

  const refund = useCallback(async (id: number) => {
    setLoading(true)
    try {
      await refundPayment(id)
      await fetchPayments()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to refund payment'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchPayments])

  return {
    payments,
    payment,
    loading,
    error,
    fetchPayments,
    fetchPayment,
    fetchPending,
    create,
    checkStatus,
    confirm,
    reject,
    refund,
  }
}
