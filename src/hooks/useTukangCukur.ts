import { useState, useCallback } from 'react'
import {
  getBarbers,
  getBarber,
  createBarber,
  updateBarber,
  deleteBarber as deleteBarberApi,
  getBarberSchedule,
  getBarberReviews,
  createReview,
  getMyReviews,
  type CreateBarber,
  type UpdateBarber,
} from '../api/tukangCukur'

interface Barber {
  id: number
  name: string
  specialty: string
  experience: number
  bio?: string
  image?: string
  is_available: boolean
  rating?: number
}

interface UseBarberReturn {
  barbers: Barber[]
  barber: Barber | null
  schedule: unknown
  reviews: unknown[]
  loading: boolean
  error: string | null
  fetchBarbers: () => Promise<void>
  fetchBarber: (id: number) => Promise<void>
  fetchSchedule: (id: number) => Promise<void>
  fetchReviews: (id?: number) => Promise<void>
  addBarber: (data: Partial<Barber>) => Promise<void>
  editBarber: (id: number, data: Partial<Barber>) => Promise<void>
  deleteBarber: (id: number) => Promise<void>
  addReview: (barberId: number, data: { rating: number; comment: string }) => Promise<void>
}

export function useBarber(): UseBarberReturn {
  const [barbers, setBarbers] = useState<Barber[]>([])
  const [barber, setBarber] = useState<Barber | null>(null)
  const [schedule, setSchedule] = useState<unknown>(null)
  const [reviews, setReviews] = useState<unknown[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchBarbers = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getBarbers()
      setBarbers(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch barbers'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchBarber = useCallback(async (id: number) => {
    setLoading(true)
    try {
      const { data } = await getBarber(id)
      setBarber(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch barber'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchSchedule = useCallback(async (id: number) => {
    setLoading(true)
    try {
      const { data } = await getBarberSchedule(id)
      setSchedule(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch schedule'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchReviews = useCallback(async (barberId?: number) => {
    setLoading(true)
    try {
      const { data } = barberId
        ? await getBarberReviews(barberId)
        : await getMyReviews()
      setReviews(data)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch reviews'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const addBarber = useCallback(async (data: Partial<Barber>) => {
    setLoading(true)
    try {
      await createBarber(data as unknown as CreateBarber)
      await fetchBarbers()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create barber'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchBarbers])

  const editBarber = useCallback(async (id: number, data: Partial<Barber>) => {
    setLoading(true)
    try {
      await updateBarber(id, data as unknown as UpdateBarber)
      await fetchBarbers()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update barber'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchBarbers])

  const deleteBarber = useCallback(async (id: number) => {
    setLoading(true)
    try {
      await deleteBarberApi(id)
      await fetchBarbers()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete barber'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchBarbers])

  const addReview = useCallback(async (barberId: number, data: { rating: number; comment: string }) => {
    setLoading(true)
    try {
      await createReview(barberId, data)
      await fetchReviews(barberId)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create review'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchReviews])

  return {
    barbers,
    barber,
    schedule,
    reviews,
    loading,
    error,
    fetchBarbers,
    fetchBarber,
    fetchSchedule,
    fetchReviews,
    addBarber,
    editBarber,
    deleteBarber,
    addReview,
  }
}
