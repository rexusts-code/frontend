import toast from 'react-hot-toast'

export interface ApiError {
  response?: {
    data?: {
      message?: string
      errors?: Record<string, string[]>
    }
  }
  message?: string
}

export function handleError(error: ApiError, defaultMessage: string = 'Terjadi kesalahan'): string {
  const message =
    error.response?.data?.message ||
    error.message ||
    defaultMessage

  return message
}

export function handleApiError(
  error: ApiError,
  options?: {
    showToast?: boolean
    defaultMessage?: string
    onErrors?: (errors: Record<string, string[]>) => void
  }
): string {
  const { showToast = true, defaultMessage = 'Terjadi kesalahan', onErrors } = options || {}

  const message = handleError(error, defaultMessage)

  const errors = error.response?.data?.errors
  if (errors && onErrors) {
    onErrors(errors)
  }

  if (showToast) {
    toast.error(message)
  }

  return message
}

export function formatValidationError(errors: Record<string, string[]>): string {
  const firstKey = Object.keys(errors)[0]
  return firstKey ? errors[firstKey][0] : 'Validasi gagal'
}

export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    ('response' in error || 'message' in error)
  )
}
