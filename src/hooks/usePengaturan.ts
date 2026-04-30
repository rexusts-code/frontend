import { create } from 'zustand'
import { client } from '../api/klien'

interface SettingsState {
  settings: Record<string, any>
  loading: boolean
  initialized: boolean
  fetchSettings: () => Promise<void>
}

export const useSettings = create<SettingsState>((set, get) => ({
  settings: {},
  loading: false,
  initialized: false,
  fetchSettings: async () => {
    if (get().loading) return
    set({ loading: true })
    try {
      const r = await client.get('/settings')
      set({ settings: r.data, initialized: true })
    } catch (err) {
      console.error('Failed to fetch settings:', err)
    } finally {
      set({ loading: false })
    }
  },
}))
