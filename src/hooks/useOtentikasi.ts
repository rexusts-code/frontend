import { create } from 'zustand'
import { login as apiLogin, register as apiRegister, logout as apiLogout, getMe, googleLogin as apiGoogleLogin, googleRegister as apiGoogleRegister } from '../api/otentikasi'

interface User {
  membership_level: string
  id: number
  slug: string
  name: string
  email: string
  phone?: string
  role: 'admin' | 'barber' | 'user'
  avatar?: string
  created_at?: string
}

interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  googleLogin: (credential: string) => Promise<void>
  googleRegister: (credential: string) => Promise<void>
  register: (name: string, email: string, password: string, password_confirmation: string, phone?: string) => Promise<void>
  logout: () => Promise<void>
  fetchUser: () => Promise<void>
  clearError: () => void
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,

  login: async (email: string, password: string) => {
    set({ loading: true, error: null })
    try {
      const { data } = await apiLogin({ email, password })
      localStorage.setItem('token', data.token)
      set({ token: data.token, user: data.user })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Login failed'
      set({ error: message })
      throw err
    } finally {
      set({ loading: false })
    }
  },

  googleLogin: async (credential: string) => {
    set({ loading: true, error: null })
    try {
      const { data } = await apiGoogleLogin({ token: credential })
      localStorage.setItem('token', data.token)
      set({ token: data.token, user: data.user })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Google login failed'
      set({ error: message })
      throw err
    } finally {
      set({ loading: false })
    }
  },

  googleRegister: async (credential: string) => {
    set({ loading: true, error: null })
    try {
      const { data } = await apiGoogleRegister({ token: credential })
      localStorage.setItem('token', data.token)
      set({ token: data.token, user: data.user })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Google register failed'
      set({ error: message })
      throw err
    } finally {
      set({ loading: false })
    }
  },

  register: async (name: string, email: string, password: string, password_confirmation: string, phone?: string) => {
    set({ loading: true, error: null })
    try {
      const { data } = await apiRegister({ name, email, password, password_confirmation, phone })
      localStorage.setItem('token', data.token)
      set({ token: data.token, user: data.user })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Registration failed'
      set({ error: message })
      throw err
    } finally {
      set({ loading: false })
    }
  },

  logout: async () => {
    try {
      await apiLogout()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      localStorage.removeItem('token')
      set({ user: null, token: null })
    }
  },

  fetchUser: async () => {
    if (!get().token) return
    try {
      const { data } = await getMe()
      set({ user: data })
    } catch {
      localStorage.removeItem('token')
      set({ user: null, token: null })
    }
  },

  clearError: () => set({ error: null }),
}))
