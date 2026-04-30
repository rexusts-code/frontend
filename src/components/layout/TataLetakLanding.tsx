import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ROUTES, MENU } from '../../constants/indeks'
import { useAuth, useSettings } from '../../hooks/indeks'
import { FOOTER_LINKS } from '../../constants/menu'

interface LandingLayoutProps {
  children: React.ReactNode
  activePath?: string
}

export function LandingLayout({ children, activePath = '/' }: LandingLayoutProps) {
  const { user, logout } = useAuth()
  const { settings } = useSettings()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.HOME)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {/* Navbar */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[95%] max-w-7xl ${scrolled ? 'top-4' : 'top-8'}`}>
        <div className={`rounded-[2rem] transition-all duration-500 border border-white/5 ${scrolled ? 'bg-black/60 backdrop-blur-2xl px-8 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)]' : 'bg-transparent px-4 py-6'}`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button onClick={() => navigate(ROUTES.HOME)} className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f1d592] via-[#d4af37] to-[#b8960c] flex items-center justify-center text-black font-black text-2xl group-hover:rotate-[15deg] transition-all duration-500 shadow-2xl shadow-[#d4af37]/30">
                ✂
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xl font-black tracking-tighter leading-none italic">
                  <span className="gold-text-gradient">{settings.shop_name?.split(' ')[0] || 'The'}</span>
                  <span className="text-white ml-1">{settings.shop_name?.split(' ').slice(1).join(' ') || 'Barber'}</span>
                </span>
                <span className="text-[9px] text-gray-500 font-black uppercase tracking-[0.4em] mt-1">{settings.shop_tagline || 'Standar Keunggulan Pria'}</span>
              </div>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-10">
              {MENU.PUBLIC.map((m) => (
                <Link
                  key={m.href}
                  to={m.href}
                  className={`nav-link ${m.href === activePath ? 'nav-link-active' : ''}`}
                >
                  {m.label}
                </Link>
              ))}
              {user?.role === 'admin' ? (
                <Link
                  to={ROUTES.ADMIN_DASHBOARD}
                  className="text-[10px] font-black tracking-[0.2em] uppercase text-[#d4af37] px-5 py-2 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full hover:bg-[#d4af37]/20 transition-all flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
                  Dasbor Admin
                </Link>
              ) : user ? (
                <Link
                  to={ROUTES.USER_DASHBOARD.replace(':slug', user.slug || 'default')}
                  className="text-[10px] font-black tracking-[0.2em] uppercase text-[#d4af37] px-5 py-2 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full hover:bg-[#d4af37]/20 transition-all flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
                  Dasbor
                </Link>
              ) : null}
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-8">
              {user ? (
                <div className="flex items-center gap-2">
                  <Link to={ROUTES.USER_PROFILE.replace(':slug', user?.slug || 'default')} className="flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/10 rounded-2xl hover:border-[#d4af37]/40 transition-all group">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#d4af37] to-[#b8960c] flex items-center justify-center text-black text-xs font-black shadow-lg">{user.name.charAt(0)}</div>
                    <span className="text-xs font-black text-white group-hover:text-[#d4af37] transition-colors uppercase tracking-widest">{user.name.split(' ')[0]}</span>
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="p-2.5 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all border border-white/5"
                    title="Keluar"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                    </svg>
                  </button>
                </div>
              ) : (
                <>
                  <Link to={ROUTES.LOGIN} className="text-xs text-gray-500 hover:text-white font-black uppercase tracking-widest transition-colors">Masuk</Link>
                  <Link to={ROUTES.REGISTER} className="btn-premium">Reservasi</Link>
                </>
              )}
            </div>

            {/* Mobile Toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden w-12 h-12 flex items-center justify-center bg-white/5 rounded-2xl border border-white/10">
              <div className="w-6 flex flex-col gap-1.5">
                <span className={`h-0.5 w-full bg-white transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`h-0.5 w-full bg-white transition-all ${mobileOpen ? 'opacity-0' : ''}`}></span>
                <span className={`h-0.5 w-full bg-white transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 rounded-[2.5rem] bg-[#0a0a0a]/95 backdrop-blur-3xl border border-white/5 p-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="space-y-6">
              {MENU.PUBLIC.map((m) => (
                <Link
                  key={m.href}
                  to={m.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block text-lg font-black tracking-widest uppercase transition-colors ${m.href === activePath ? 'gold-text-gradient' : 'text-gray-500 hover:text-white'}`}
                >
                  {m.label}
                </Link>
              ))}
              {user?.role === 'admin' && (
                <Link
                  to={ROUTES.ADMIN_DASHBOARD.replace(':slug', user?.slug || 'default')}
                  onClick={() => setMobileOpen(false)}
                  className="block text-lg font-black tracking-widest uppercase text-[#d4af37]"
                >
                  Dasbor
                </Link>
              )}
              {user && (
                <button
                  onClick={handleLogout}
                  className="block w-full text-left text-lg font-black tracking-widest uppercase text-red-500"
                >
                  Keluar
                </button>
              )}
              {!user && (
                <div className="flex flex-col gap-4 pt-8 border-t border-white/5">
                  <Link to={ROUTES.LOGIN} onClick={() => setMobileOpen(false)} className="w-full text-center py-5 text-sm font-black uppercase tracking-widest text-gray-400 border border-white/10 rounded-[1.5rem]">Masuk</Link>
                  <Link to={ROUTES.REGISTER} onClick={() => setMobileOpen(false)} className="w-full text-center py-5 text-sm font-black uppercase tracking-widest bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black rounded-[1.5rem]">Daftar</Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            {/* Brand */}
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#b8960c] flex items-center justify-center text-black font-black text-2xl">✂</div>
                <div className="flex flex-col">
                  <span className="text-xl font-black italic tracking-tighter leading-none">
                    <span className="gold-text-gradient">{settings.shop_name?.split(' ')[0] || 'The'}</span> <span className="text-white">{settings.shop_name?.split(' ').slice(1).join(' ') || 'Barber'}</span>
                  </span>
                  <span className="text-[8px] text-gray-500 font-black uppercase tracking-[0.3em] mt-1">Sejak {settings.shop_since || '2024'}</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 italic">"{settings.shop_tagline || 'Professional Haircut & Styling'}"</p>
              <div className="flex gap-4 mb-8">
                {[
                  { key: 'instagram', url: settings.social_instagram },
                  { key: 'facebook', url: settings.social_facebook },
                  { key: 'twitter', url: settings.social_twitter },
                  { key: 'tiktok', url: settings.social_tiktok },
                ].filter(s => s.url).map((s) => (
                  <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 hover:text-[#d4af37] hover:border-[#d4af37]/30 transition-all duration-500">
                    <span className="text-[10px] font-black">{s.key.charAt(0).toUpperCase()}</span>
                  </a>
                ))}
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors cursor-default">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#d4af37] text-xs">📞</div>
                  <span className="text-xs font-bold">{settings.shop_phone || '+62 812 3456 7890'}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors cursor-default">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#d4af37] text-xs">✉️</div>
                  <span className="text-xs font-bold">{settings.shop_email || 'info@thebarber.com'}</span>
                </div>
                <div className="flex items-start gap-3 text-gray-500 hover:text-white transition-colors cursor-default">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#d4af37] text-xs mt-0.5">📍</div>
                  <span className="text-xs font-bold leading-relaxed">{settings.shop_address || 'Jl. Raya Utama No. 123, Jakarta'}</span>
                </div>
              </div>
            </div>

            {/* Links */}
            {Object.entries(FOOTER_LINKS).map(([key, links]) => (
              <div key={key}>
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#d4af37] mb-8">{key === 'COMPANY' ? 'Navigasi' : key === 'SUPPORT' ? 'Informasi' : 'Kontak'}</h3>
                <ul className="space-y-4">
                  {links.map((l, idx) => (
                    <li key={`${l.href}-${idx}`}>
                      <Link to={l.href === '#' ? '/' : l.href} className="text-gray-500 hover:text-white text-xs font-bold transition-all duration-300 flex items-center gap-2 group">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]/0 group-hover:bg-[#d4af37] transition-all"></span>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">© {new Date().getFullYear()} {settings.shop_name || 'TheBarber'}. All Rights Reserved.</p>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">
              <Link to="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
              <Link to="#" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

