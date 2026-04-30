import { Link } from 'react-router-dom'
import { ROUTES } from '../constants/indeks'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] px-4">
      <div className="text-center">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#b8960c] flex items-center justify-center text-black font-black text-4xl shadow-2xl shadow-[#d4af37]/20 mx-auto mb-8 animate-bounce">
          404
        </div>
        <h1 className="text-4xl font-black text-white mb-3 tracking-tighter">NYASAR YA?</h1>
        <p className="text-gray-500 mb-10 max-w-xs mx-auto">Halaman yang kamu cari mungkin sudah dicukur atau dipindahkan ke alamat lain.</p>
        <Link to={ROUTES.HOME} className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all inline-block">
          Balik ke Beranda
        </Link>
      </div>
    </div>
  )
}
