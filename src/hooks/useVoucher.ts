import { useState, useCallback } from 'react'
import {
  getVouchers,
  getMyVouchers,
  validateVoucher,
  claimVoucher,
  createVoucher,
  updateVoucher,
  deleteVoucher as deleteVoucherApi,
  applyVoucher,
} from '../api/voucher'
import type {
  Voucher,
  CreateVoucherRequest,
  ValidateVoucherResponse,
} from '../types/voucher'
import type { ApiError } from '../utils/kesalahan'

interface UseVoucherReturn {
  vouchers: Voucher[]
  loading: boolean
  error: string | null
  validation: ValidateVoucherResponse | null
  fetchVouchers: () => Promise<void>
  fetchMyVouchers: () => Promise<void>
  validate: (code: string, amount: number) => Promise<ValidateVoucherResponse | null>
  claim: (code: string) => Promise<void>
  create: (data: CreateVoucherRequest) => Promise<void>
  update: (id: number, data: Partial<CreateVoucherRequest>) => Promise<void>
  deleteVoucher: (id: number) => Promise<void>
  apply: (code: string, bookingId: number) => Promise<void>
}

export function useVoucher(): UseVoucherReturn {
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [validation, setValidation] = useState<ValidateVoucherResponse | null>(null)

  const fetchVouchers = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getVouchers()
      setVouchers(data)
    } catch (err: unknown) {
      const apiError = err as ApiError
      const message = apiError.response?.data?.message || 'Failed to fetch vouchers'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchMyVouchers = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getMyVouchers()
      setVouchers(data)
    } catch (err: unknown) {
      const apiError = err as ApiError
      const message = apiError.response?.data?.message || 'Failed to fetch my vouchers'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const validate = useCallback(async (code: string, amount: number) => {
    setLoading(true)
    try {
      const { data } = await validateVoucher({ code, total_amount: amount })
      setValidation(data)
      return data
    } catch (err: unknown) {
      const apiError = err as ApiError
      const message = apiError.response?.data?.message || 'Invalid voucher'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const claim = useCallback(async (code: string) => {
    setLoading(true)
    try {
      await claimVoucher(code)
      await fetchVouchers()
    } catch (err: unknown) {
      const apiError = err as ApiError
      const message = apiError.response?.data?.message || 'Failed to claim voucher'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchVouchers])

  const create = useCallback(async (data: CreateVoucherRequest) => {
    setLoading(true)
    try {
      await createVoucher(data)
      await fetchVouchers()
    } catch (err: unknown) {
      const apiError = err as ApiError
      const message = apiError.response?.data?.message || 'Failed to create voucher'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchVouchers])

  const update = useCallback(async (id: number, data: Partial<CreateVoucherRequest>) => {
    setLoading(true)
    try {
      await updateVoucher(id, data)
      await fetchVouchers()
    } catch (err: unknown) {
      const apiError = err as ApiError
      const message = apiError.response?.data?.message || 'Failed to update voucher'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchVouchers])

  const deleteVoucher = useCallback(async (id: number) => {
    setLoading(true)
    try {
      await deleteVoucherApi(id)
      await fetchVouchers()
    } catch (err: unknown) {
      const apiError = err as ApiError
      const message = apiError.response?.data?.message || 'Failed to delete voucher'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchVouchers])

  const apply = useCallback(async (code: string, bookingId: number) => {
    setLoading(true)
    try {
      await applyVoucher(code, bookingId)
    } catch (err: unknown) {
      const apiError = err as ApiError
      const message = apiError.response?.data?.message || 'Failed to apply voucher'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    vouchers,
    loading,
    error,
    validation,
    fetchVouchers,
    fetchMyVouchers,
    validate,
    claim,
    create,
    update,
    deleteVoucher,
    apply,
  }
}
