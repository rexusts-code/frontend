import { useState, useCallback } from 'react'
import {
  getDashboard,
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser as deleteUserApi,
  blockUser,
  unblockUser,
  getAdminBookings,
  getAdminPayments,
  getAdminReports,
  toggleBarberAvailability,
  type UserFilters,
  type BookingFilters,
} from '../api/admin'

interface AdminState {
  stats: Record<string, unknown> | null
  users: Record<string, unknown>[]
  bookings: Record<string, unknown>[]
  payments: Record<string, unknown>[]
  reports: Record<string, unknown>[]
  loading: boolean
  error: string | null
}

interface UseAdminReturn extends AdminState {
  fetchDashboard: () => Promise<void>
  fetchUsers: (filters?: UserFilters) => Promise<void>
  fetchUser: (id: number) => Promise<void>
  addUser: (data: Record<string, unknown>) => Promise<void>
  editUser: (id: number, data: Record<string, unknown>) => Promise<void>
  deleteUser: (id: number) => Promise<void>
  block: (id: number) => Promise<void>
  unblock: (id: number) => Promise<void>
  fetchBookings: (filters?: BookingFilters) => Promise<void>
  fetchPayments: () => Promise<void>
  fetchReports: () => Promise<void>
  toggleAvailability: (barberId: number) => Promise<void>
}

export function useAdmin(): UseAdminReturn {
  const [state, setState] = useState<AdminState>({
    stats: null,
    users: [],
    bookings: [],
    payments: [],
    reports: [],
    loading: false,
    error: null,
  })

  const fetchDashboard = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const { data } = await getDashboard()
      setState((s) => ({ ...s, stats: data, loading: false }))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
    }
  }, [])

  const fetchUsers = useCallback(async (filters?: UserFilters) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const { data } = await getUsers(filters)
      setState((s) => ({ ...s, users: data, loading: false }))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
    }
  }, [])

  const fetchUser = useCallback(async (id: number) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const { data } = await getUser(id)
      setState((s) => ({ ...s, users: [data], loading: false }))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
    }
  }, [])

  const addUser = useCallback(async (data: Record<string, unknown>) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      await createUser(data)
      await fetchUsers()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
      throw err
    }
  }, [fetchUsers])

  const editUser = useCallback(async (id: number, data: Record<string, unknown>) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      await updateUser(id, data)
      await fetchUsers()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
      throw err
    }
  }, [fetchUsers])

  const deleteUser = useCallback(async (id: number) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      await deleteUserApi(id)
      await fetchUsers()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
      throw err
    }
  }, [fetchUsers])

  const block = useCallback(async (id: number) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      await blockUser(id)
      await fetchUsers()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
      throw err
    }
  }, [fetchUsers])

  const unblock = useCallback(async (id: number) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      await unblockUser(id)
      await fetchUsers()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
      throw err
    }
  }, [fetchUsers])

  const fetchBookings = useCallback(async (filters?: BookingFilters) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const { data } = await getAdminBookings(filters)
      setState((s) => ({ ...s, bookings: data, loading: false }))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
    }
  }, [])

  const fetchPayments = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const { data } = await getAdminPayments()
      setState((s) => ({ ...s, payments: data, loading: false }))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
    }
  }, [])

  const fetchReports = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const { data } = await getAdminReports()
      setState((s) => ({ ...s, reports: data, loading: false }))
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
    }
  }, [])

  const toggleAvailability = useCallback(async (barberId: number) => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      await toggleBarberAvailability(barberId)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setState((s) => ({ ...s, error: message, loading: false }))
      throw err
    } finally {
      setState((s) => ({ ...s, loading: false }))
    }
  }, [])

  return {
    ...state,
    fetchDashboard,
    fetchUsers,
    fetchUser,
    addUser,
    editUser,
    deleteUser,
    block,
    unblock,
    fetchBookings,
    fetchPayments,
    fetchReports,
    toggleAvailability,
  }
}
