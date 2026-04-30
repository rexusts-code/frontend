export function formatDate(date: string | Date, format?: string): string {
  const d = typeof date === 'string' ? new Date(date) : date

  if (isNaN(d.getTime())) {
    return '-'
  }

  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')

  if (format === 'short') {
    return `${day}/${month}/${year}`
  }

  if (format === 'time') {
    return `${hours}:${minutes}`
  }

  if (format === 'datetime') {
    return `${day}/${month}/${year} ${hours}:${minutes}`
  }

  return `${year}-${month}-${day}`
}

export function formatCurrency(amount: number, locale: string = 'id-ID'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatRupiah(amount: number, type: 'short' | 'full' = 'full'): string {
  if (type === 'short') {
    if (amount >= 1000) {
      const k = amount / 1000
      return k % 1 === 0 ? k + 'k' : k.toFixed(1) + 'k'
    }
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount).replace('Rp', 'Rp ')
}

export function formatNumber(num: number, locale: string = 'id-ID'): string {
  return new Intl.NumberFormat(locale).format(num)
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.startsWith('62')) {
    return `+62 ${cleaned.slice(2, 4)} ${cleaned.slice(4, 8)} ${cleaned.slice(8)}`
  }
  if (cleaned.startsWith('0')) {
    return `0${cleaned.slice(1, 3)} ${cleaned.slice(3, 7)} ${cleaned.slice(7)}`
  }
  return phone
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  if (hours === 0) {
    return `${mins} menit`
  }

  if (mins === 0) {
    return `${hours} jam`
  }

  return `${hours} jam ${mins} menit`
}

export function formatName(name: string): string {
  return name
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getFileUrl(path: string | null | undefined): string {
  if (!path) return ''
  if (path.startsWith('http')) return path

  let finalPath = path
  if (!path.startsWith('/storage/') && !path.startsWith('storage/')) {
    finalPath = `/storage/${path}`
  } else if (path.startsWith('storage/')) {
    finalPath = `/${path}`
  }

  // Ensure leading slash and no double slashes
  if (!finalPath.startsWith('/')) finalPath = '/' + finalPath
  finalPath = finalPath.replace(/\/+/g, '/')

  const baseUrl = (import.meta.env.VITE_API_URL || '').replace('/api', '')
  return `${baseUrl}${finalPath}`
}

