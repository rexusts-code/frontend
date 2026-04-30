export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function validatePhone(phone: string): boolean {
  const re = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/
  return re.test(phone.replace(/\s/g, ''))
}

export function validatePassword(password: string): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('Password minimal 8 karakter')
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password harus mengandung huruf kapital')
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password harus mengandung huruf kecil')
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password harus mengandung angka')
  }

  return { valid: errors.length === 0, errors }
}

export function validateRequired(value: unknown): boolean {
  if (typeof value === 'string') {
    return value.trim().length > 0
  }
  return value !== null && value !== undefined
}

export function validateMinLength(value: string, min: number): boolean {
  return value.length >= min
}

export function validateMaxLength(value: string, max: number): boolean {
  return value.length <= max
}

export function validateMinNumber(value: number, min: number): boolean {
  return value >= min
}

export function validateMaxNumber(value: number, max: number): boolean {
  return value <= max
}

export function validateDate(date: string): boolean {
  const d = new Date(date)
  return d instanceof Date && !isNaN(d.getTime())
}

export function validateFutureDate(date: string): boolean {
  return new Date(date) > new Date()
}
