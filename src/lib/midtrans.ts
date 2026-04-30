export interface SnapResult {
  status_code: string
  status_message: string
  transaction_id: string
  order_id: string
  gross_amount: string
  payment_type: string
  transaction_time: string
  transaction_status: string
  [key: string]: unknown
}

interface MidtransSnap {
  pay: (
    snapToken: string,
    options?: {
      onSuccess?: (result: SnapResult) => void
      onPending?: (result: SnapResult) => void
      onError?: (result: SnapResult) => void
      onClose?: () => void
    }
  ) => void
}

declare global {
  interface Window {
    MidtransSnap?: MidtransSnap
  }
}

export interface MidtransConfig {
  clientKey: string
  serverKey?: string
  isProduction: boolean
}

let initialized = false

export function initMidtrans(config: MidtransConfig): void {
  if (initialized) return

  const script = document.createElement('script')
  script.src = config.isProduction
    ? 'https://app.midtrans.com/snap/snap.js'
    : 'https://app.sandbox.midtrans.com/snap/snap.js'
  script.setAttribute('data-client-key', config.clientKey)
  document.body.appendChild(script)

  script.onload = () => {
    initialized = true
    console.log('Midtrans Snap loaded')
  }

  script.onerror = () => {
    console.error('Failed to load Midtrans Snap')
  }
}

export function openPaymentPopup(
  snapToken: string,
  options?: {
    onSuccess?: (result: SnapResult) => void
    onError?: (error: SnapResult) => void
    onClose?: () => void
  }
): void {
  if (!window.MidtransSnap) {
    console.error('Midtrans Snap not loaded')
    return
  }

  const { onSuccess, onError, onClose } = options || {}

  window.MidtransSnap.pay(snapToken, {
    onSuccess: (result: SnapResult) => {
      console.log('Payment success:', result)
      onSuccess?.(result)
    },
    onError: (error: SnapResult) => {
      console.error('Payment error:', error)
      onError?.(error)
    },
    onClose: () => {
      console.log('Payment popup closed')
      onClose?.()
    },
  })
}

export function getMidtransUrl(): string {
  const isProduction = import.meta.env.VITE_MIDTRANS_IS_PRODUCTION === 'true'
  return isProduction
    ? 'https://app.midtrans.com'
    : 'https://app.sandbox.midtrans.com'
}
