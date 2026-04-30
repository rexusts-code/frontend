import { LandingLayout } from '../../components/layout/TataLetakLanding';
import { ROUTES } from '../../constants/indeks';
import { Link } from "react-router-dom";
import { useAuth } from '../../hooks/indeks';
import { useState, useEffect } from 'react';
import { getVouchers } from '../../api/voucher';

export default function Promo() {
  const { user } = useAuth();
  const [promos, setPromos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const slug = user?.slug || "default";
  const bookingLink = user ? ROUTES.USER_BOOKING.replace(":slug", slug) : ROUTES.LOGIN;

  useEffect(() => {
    getVouchers()
      .then(({ data }) => {
        setPromos(data.data ?? data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <LandingLayout activePath={ROUTES.PROMO}>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/10 to-transparent opacity-30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#d4af37] text-sm font-semibold uppercase tracking-widest">Promo</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-3 mb-4 text-white">Penawaran Spesial</h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">Jangan lewatkan promo menarik dari kami</p>
        </div>
      </section>

      {/* Promo Cards */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20">
              <div className="w-12 h-12 border-2 border-[#d4af37]/20 border-t-[#d4af37] rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-500 text-xs font-black uppercase tracking-widest">Memuat Promo...</p>
            </div>
          ) : promos.length === 0 ? (
            <div className="text-center py-20 glass-card">
              <p className="text-gray-500 text-xs font-black uppercase tracking-widest">Belum Ada Promo Saat Ini</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {promos.map((p) => (
                <div
                  key={p.id}
                  className="glass-card relative p-8 border-[#d4af37]/20 hover:border-[#d4af37]/40"
                >
                  {/* Glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-3xl" />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-bold text-white">{p.name || p.title || `Diskon ${p.discount_value}${p.discount_type === 'percentage' ? '%' : ''}`}</h3>
                      {p.is_active && (
                        <span className="px-2 py-0.5 text-xs font-bold bg-[#d4af37] text-black rounded-full">AKTIF</span>
                      )}
                    </div>

                    <p className="text-gray-400 mb-6">{p.description || p.desc || `Minimal pembelian ${p.min_purchase}`}</p>

                    <div className="flex items-center gap-4">
                      <code className="px-4 py-2 bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] font-mono font-bold rounded-lg tracking-wider">{p.code}</code>
                      <Link to={bookingLink} className="text-sm text-[#d4af37] hover:underline">
                        Pakai →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </LandingLayout>
  );
}
