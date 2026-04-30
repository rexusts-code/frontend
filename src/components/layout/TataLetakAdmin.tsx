import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../constants/indeks'
import { useAuth, useSettings } from '../../hooks/indeks'
import {
  HomeIcon,
  ArrowLeftOnRectangleIcon,
} from '../../icons/indeks'

interface AdminLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
}

export function AdminLayout({ children, title, subtitle }: AdminLayoutProps) {
  const { logout } = useAuth()
  const { settings } = useSettings()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.HOME)
  }

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Logo & Home Button */}
            <div className="flex items-center gap-8">
              <button onClick={() => navigate(ROUTES.ADMIN_DASHBOARD)} className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4af37] to-[#b8960c] flex items-center justify-center text-black font-bold text-lg shadow-lg shadow-[#d4af37]/20 group-hover:scale-110 transition-transform">✂</div>
                <div className="flex flex-col text-left">
                  <span className="text-lg font-black tracking-tighter leading-none text-white">
                    <span className="text-[#d4af37]">{settings.shop_name?.split(' ')[0] || 'The'}</span>
                    <span className="ml-1">{settings.shop_name?.split(' ').slice(1).join(' ') || 'Barber'}</span>
                  </span>
                  <p className="text-[8px] text-gray-500 font-bold uppercase tracking-[0.3em] mt-1">Kontrol Admin</p>
                </div>
              </button>
            </div>

            {/* Center: Page Title (Desktop) */}
            <div className="hidden md:block text-center">
              {title && <h1 className="text-sm font-black tracking-[0.3em] uppercase text-white/90">{title}</h1>}
              {subtitle && <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#d4af37] mt-1">{subtitle}</p>}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4">
              <button onClick={() => navigate(ROUTES.ADMIN_DASHBOARD)} 
                className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-gray-400 hover:text-white hover:border-[#d4af37]/50 transition-all">
                <HomeIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Menu Utama</span>
              </button>
              <div className="h-8 w-px bg-white/10 mx-2"></div>
              <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
                <ArrowLeftOnRectangleIcon className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Title */}
          <div className="md:hidden mb-8">
             {title && <h1 className="text-2xl font-black text-white">{title}</h1>}
             {subtitle && <p className="text-xs font-bold uppercase tracking-widest text-[#d4af37] mt-1">{subtitle}</p>}
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
