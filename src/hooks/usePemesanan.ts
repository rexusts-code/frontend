import { useState, useCallback } from 'react'
import {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
  cancelBooking,
  deleteBooking,
  updateBookingStatus,
  type CreateBooking,
  type UpdateBooking,
} from '../api/pemesanan'

interface Booking {
  id: number
  user_id: number
  barber_id: number
  service_id: number
  date: string
  time: string
  status: string
  notes?: string
  created_at: string
}

interface UseBookingReturn {
  bookings: Booking[]
  booking: Booking | null
  loading: boolean
  error: string | null
  fetchBookings: () => Promise<void>
  fetchBooking: (id: number) => Promise<void>
  create: (data: CreateBooking) => Promise<void>
  update: (id: number, data: UpdateBooking) => Promise<void>
  cancel: (id: number) => Promise<void>
  remove: (id: number) => Promise<void>
  updateStatus: (id: number, status: string) => Promise<void>
  clearBooking: () => void
}

export function useBooking(): UseBookingReturn {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [booking, setBooking] = useState<Booking | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getBookings()
      setBookings(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch bookings'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchBooking = useCallback(async (id: number) => {
    setLoading(true)
    try {
      const { data } = await getBooking(id)
      setBooking(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch booking'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const create = useCallback(async (data: CreateBooking) => {
    setLoading(true)
    try {
      await createBooking(data)
      await fetchBookings()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create booking'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchBookings])

  const update = useCallback(async (id: number, data: UpdateBooking) => {
    setLoading(true)
    try {
      await updateBooking(id, data)
      await fetchBookings()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update booking'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchBookings])

  const cancel = useCallback(async (id: number) => {
    setLoading(true)
    try {
      await cancelBooking(id)
      await fetchBookings()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to cancel booking'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchBookings])

  const remove = useCallback(async (id: number) => {
    setLoading(true)
    try {
      await deleteBooking(id)
      await fetchBookings()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete booking'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchBookings])

  const updateStatus = useCallback(async (id: number, status: string) => {
    setLoading(true)
    try {
      await updateBookingStatus(id, status)
      await fetchBookings()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update status'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchBookings])

  const clearBooking = useCallback(() => setBooking(null), [])

  return {
    bookings,
    booking,
    loading,
    error,
    fetchBookings,
    fetchBooking,
    create,
    update,
    cancel,
    remove,
    updateStatus,
    clearBooking,
  }
}
