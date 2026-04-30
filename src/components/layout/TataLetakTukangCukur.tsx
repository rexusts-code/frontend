import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ROUTES } from '../../constants/indeks'
import { useAuth } from '../../hooks/indeks'
import {
  HomeIcon,
  CalendarIcon,
  ClockIcon,
  ChartBarIcon,
  UserIcon,
  StarIcon,
  CurrencyDollarIcon,
  ArrowLeftOnRectangleIcon,
  PhotoIcon,
} from '../../icons/indeks'

interface BarberLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
}

export function BarberLayout({ children, title, subtitle }: BarberLayoutProps) {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const slug = user?.slug || 'default'
  const menuItems = [
    { icon: HomeIcon, label: 'Dasbor', href: ROUTES.BARBER_DASHBOARD.replace(':slug', slug) },
    { icon: CalendarIcon, label: 'Jadwal', href: ROUTES.BARBER_SCHEDULE.replace(':slug', slug) },
    { icon: ClockIcon, label: 'Booking Aktif', href: ROUTES.BARBER_BOOKINGS.replace(':slug', slug) },
    { icon: ChartBarIcon, label: 'Riwayat', href: ROUTES.BARBER_HISTORY.replace(':slug', slug) },
    { icon: CurrencyDollarIcon, label: 'Penghasilan', href: ROUTES.BARBER_EARNINGS.replace(':slug', slug) },
    { icon: PhotoIcon, label: 'Portfolio', href: ROUTES.BARBER_PORTFOLIO.replace(':slug', slug) },
    { icon: StarIcon, label: 'Ulasan', href: ROUTES.BARBER_REVIEWS.replace(':slug', slug) },
    { icon: UserIcon, label: 'Profil Saya', href: ROUTES.BARBER_PROFILE.replace(':slug', slug) },
  ]

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.HOME)
  }

  return (
    <div className="min-h-screen bg-[#050505] flex font-['Inter']">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-80 bg-[#0a0a0a] border-r border-white/5 sticky top-0 h-screen z-50">
        <div className="p-10">
          <button onClick={() => navigate(ROUTES.HOME)} className="flex items-center gap-4 group mb-16">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#b8960c] flex items-center justify-center text-black font-black text-2xl group-hover:rotate-[15deg] transition-all duration-500 shadow-2xl shadow-[#d4af37]/30">
              ✂
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl font-black tracking-tighter leading-none italic">
                <span className="gold-text-gradient">BARBER</span>
                <span className="text-white ml-1.5">PRO</span>
              </span>
              <span className="text-[9px] text-gray-500 font-black uppercase tracking-[0.4em] mt-1">Panel Pekerja</span>
            </div>
          </button>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-4 px-6 py-4 rounded-[1.5rem] transition-all duration-300 group ${
                  location.pathname === item.href 
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black shadow-lg shadow-[#d4af37]/10' 
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className={`w-5 h-5 transition-transform duration-500 group-hover:scale-110 ${location.pathname === item.href ? 'text-black' : 'text-gray-600 group-hover:text-[#d4af37]'}`} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-10">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-6 py-4 text-gray-600 hover:text-red-500 transition-all group"
          >
            <ArrowLeftOnRectangleIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Keluar Panel</span>
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-40 bg-[#050505]/80 backdrop-blur-2xl border-b border-white/5 px-6 lg:px-10 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-12 h-12 flex items-center justify-center bg-white/5 rounded-2xl border border-white/10"
            >
              <div className="w-6 flex flex-col gap-1.5">
                <span className="h-0.5 w-full bg-white"></span>
                <span className="h-0.5 w-full bg-white"></span>
              </div>
            </button>
            <div className="hidden lg:block">
              <h2 className="text-white font-black italic text-xl">{title || 'Ruang Kerja'}</h2>
              <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.4em] mt-1">{subtitle || 'Manajemen Layanan'}</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link to={ROUTES.BARBER_PROFILE.replace(':slug', slug)} className="flex items-center gap-4 group">
              <div className="text-right hidden sm:block">
                <p className="text-white text-xs font-black italic leading-none">{user?.name}</p>
                <p className="text-[9px] text-[#d4af37] font-black uppercase tracking-[0.2em] mt-1">Barber Aktif</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#b8960c] p-[2px] transition-transform group-hover:scale-105 shadow-xl shadow-[#d4af37]/20">
                <div className="w-full h-full rounded-[0.9rem] bg-[#0a0a0a] flex items-center justify-center text-[#d4af37] font-black italic text-lg uppercase">
                  {user?.name?.charAt(0)}
                </div>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-10 relative">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-[#d4af37]/3 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-0 left-0 bottom-0 w-80 bg-[#0a0a0a] p-8 border-r border-white/5 animate-in slide-in-from-left duration-500">
             <div className="flex justify-between items-center mb-12">
               <span className="gold-text-gradient font-black italic text-xl">BARBER MENU</span>
               <button onClick={() => setMobileOpen(false)} className="text-gray-500 text-2xl font-light">×</button>
             </div>
             <nav className="space-y-4">
               {menuItems.map((item) => (
                 <Link
                   key={item.href}
                   to={item.href}
                   onClick={() => setMobileOpen(false)}
                   className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${
                     location.pathname === item.href 
                       ? 'bg-[#d4af37] text-black font-black' 
                       : 'text-gray-500'
                   }`}
                 >
                   <item.icon className="w-5 h-5" />
                   <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                 </Link>
               ))}
             </nav>
          </div>
        </div>
      )}
    </div>
  )
}
