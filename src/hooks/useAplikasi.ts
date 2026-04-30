import { create } from 'zustand'

interface AppState {
  sidebarOpen: boolean
  mobileMenuOpen: boolean
  activeModal: string | null
  loading: boolean
  setSidebarOpen: (open: boolean) => void
  setMobileMenuOpen: (open: boolean) => void
  openModal: (modalId: string) => void
  closeModal: () => void
  setLoading: (loading: boolean) => void
}

export const useApp = create<AppState>((set) => ({
  sidebarOpen: true,
  mobileMenuOpen: false,
  activeModal: null,
  loading: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  openModal: (modalId) => set({ activeModal: modalId }),
  closeModal: () => set({ activeModal: null }),
  setLoading: (loading) => set({ loading }),
}))
