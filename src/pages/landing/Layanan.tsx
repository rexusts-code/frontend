import { LandingLayout } from '../../components/layout/TataLetakLanding';
import { ROUTES } from '../../constants/indeks';
import { Link } from "react-router-dom";
import { formatRupiah } from '../../utils/format';

import { useState, useEffect } from 'react';
import { getServices } from '../../api/layanan';

interface Service {
  id: number;
  name: string;
  price: number;
  duration: number;
  description: string;
  image?: string;
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices()
      .then(({ data }) => {
        setServices(data.data ?? data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <LandingLayout activePath={ROUTES.SERVICES}>
      {/* Hero */}
      <section className="relative pt-48 pb-24 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/10 via-transparent to-[#050505]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#d4af37]/5 via-transparent to-transparent blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-block px-6 py-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full animate-fade-in">
            <span className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em]">Kurasi Ritual Pria</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter leading-none">
            RITUAL <span className="gold-text-gradient">KAMI.</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Pilihlah dari koleksi layanan eksklusif kami yang dirancang untuk membangkitkan karisma dan kepercayaan diri Anda.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-40">
              <div className="w-16 h-16 border-4 border-[#d4af37]/20 border-t-[#d4af37] rounded-full animate-spin mx-auto mb-6"></div>
              <p className="text-gray-500 font-black uppercase tracking-widest text-[10px]">Menyinkronkan Ritual...</p>
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-40 glass-card">
              <p className="text-gray-500 font-black uppercase tracking-widest text-[10px]">Belum Ada Layanan Yang Tersedia</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="group relative glass-card !p-0 !rounded-[2.5rem] overflow-hidden hover:border-[#d4af37]/40 transition-all duration-700"
                >
                  <div className="h-80 overflow-hidden relative">
                    <img 
                      src={s.image || "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80"} 
                      alt={s.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 grayscale-[20%] group-hover:grayscale-0" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                    <div className="absolute top-6 right-6">
                      <div className="bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl">
                        <span className="text-white font-black text-xs uppercase tracking-widest">{s.duration} Menit</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-10 space-y-6">
                    <div>
                      <h3 className="text-2xl font-black text-white italic tracking-tight mb-3 group-hover:gold-text-gradient transition-all">{s.name}</h3>
                      <p className="text-gray-500 text-xs leading-relaxed font-medium line-clamp-3">{s.description}</p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-8 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#d4af37] mb-1">Investasi Gaya</span>
                        <span className="text-2xl font-black text-white italic">
                          {formatRupiah(s.price, 'short')}
                        </span>
                      </div>
                      <Link 
                        to={ROUTES.REGISTER}
                        className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#d4af37] hover:text-black transition-all duration-500 group/btn"
                      >
                        <span className="text-xl group-hover/btn:translate-x-1 transition-transform">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-32 text-center relative">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#d4af37]/5 blur-[100px] rounded-full pointer-events-none" />
             <div className="relative space-y-10">
                <h3 className="text-3xl font-black text-white italic">Siap Untuk Transformasi Anda?</h3>
                <Link 
                  to={ROUTES.REGISTER} 
                  className="btn-premium px-20 py-8 text-sm"
                >
                  Pesan Sesi Anda Sekarang
                </Link>
                <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.3em] italic">* Harga dapat bervariasi sesuai dengan permintaan khusus dan detail pengerjaan</p>
             </div>
          </div>
        </div>
      </section>
    </LandingLayout>
  );
}
