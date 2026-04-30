import { useEffect, useState } from "react";
import { StarIcon, SparklesIcon, AcademicCapIcon, ClockIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";
import { LandingLayout } from '../../components/layout/TataLetakLanding';
import { ROUTES } from '../../constants/indeks';
import { useSettings } from '../../hooks/indeks';
import { Link } from "react-router-dom";
import { useAuth } from '../../hooks/indeks';
import { getBarbers } from '../../api/tukangCukur';

interface Barber {
  id: number;
  name: string;
  nickname: string;
  bio: string;
  experience_years: number;
  avatar: string;
  is_available: boolean;
  rating?: number;
  total_reviews?: number;
}

export default function Barbers() {
  const { user } = useAuth();
  const { settings } = useSettings();
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [loading, setLoading] = useState(true);
  
  const slug = user?.slug || "default";
  const bookingLink = user ? ROUTES.USER_BOOKING.replace(":slug", slug) : ROUTES.LOGIN;

  useEffect(() => {
    getBarbers().then(({ data }) => {
      setBarbers(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <LandingLayout activePath={ROUTES.BARBERS}>
      {/* Hero */}
      <section className="relative pt-48 pb-24 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 z-0">
          <img 
            src={settings.barbers_bg || "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1920&q=80"} 
            alt="Barber Team" 
            className="w-full h-full object-cover opacity-10 scale-105 grayscale" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/90 via-[#050505]/60 to-[#050505]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-block px-6 py-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full animate-fade-in">
            <span className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em]">Kurator Estetika Pria</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter leading-none">
            PARA <span className="gold-text-gradient">MAESTRO.</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Temui para seniman kami yang berdedikasi tinggi untuk memberikan detail pengerjaan terbaik pada setiap helai rambut Anda.
          </p>
        </div>
      </section>

      {/* Barbers Grid */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-40">
              <div className="w-16 h-16 border-4 border-[#d4af37]/20 border-t-[#d4af37] rounded-full animate-spin mx-auto mb-6"></div>
              <p className="text-gray-500 font-black uppercase tracking-widest text-[10px]">Menyinkronkan Data Maestro...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {barbers.map((b) => (
                <div
                  key={b.id}
                  className="group relative glass-card !p-0 !rounded-[3rem] overflow-hidden hover:border-[#d4af37]/40 transition-all duration-700 hover:-translate-y-4"
                >
                  {/* Avatar Area */}
                  <div className="relative h-96 overflow-hidden">
                    <img 
                      src={b.avatar || "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80"} 
                      alt={b.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 grayscale-[20%] group-hover:grayscale-0" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                        <StarSolid className="w-4 h-4 text-[#d4af37]" />
                        <span className="text-white text-sm font-black italic">{b.rating || "5.0"}</span>
                      </div>
                      <div className={`px-4 py-2 rounded-2xl border text-[9px] font-black uppercase tracking-[0.2em] ${b.is_available ? 'bg-green-500/10 text-green-500 border-green-500/30' : 'bg-red-500/10 text-red-500 border-red-500/30'}`}>
                        {b.is_available ? "Ready" : "In Session"}
                      </div>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-10 space-y-8">
                    <div>
                      <h3 className="text-2xl font-black text-white mb-2 italic tracking-tight group-hover:gold-text-gradient transition-all">{b.name}</h3>
                      <p className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-2">
                        <SparklesIcon className="w-4 h-4" />
                        {b.nickname || "Master Artisan"}
                      </p>
                    </div>

                    <p className="text-gray-500 text-xs font-medium leading-relaxed italic">
                      "{b.bio || "Mendedikasikan diri untuk kesempurnaan gaya pria melalui teknik pemotongan presisi dan konsultasi personal."}"
                    </p>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="flex flex-col gap-1 bg-white/[0.03] p-4 rounded-2xl border border-white/5">
                        <span className="text-white text-sm font-black italic">{b.experience_years || 0}+ Thn</span>
                        <span className="text-gray-600 text-[9px] uppercase font-black tracking-widest">Pengalaman</span>
                      </div>
                      <div className="flex flex-col gap-1 bg-white/[0.03] p-4 rounded-2xl border border-white/5">
                        <span className="text-white text-sm font-black italic">{b.total_reviews || 0}+</span>
                        <span className="text-gray-600 text-[9px] uppercase font-black tracking-widest">Konsultasi</span>
                      </div>
                    </div>

                    <Link
                      to={bookingLink}
                      className="btn-premium w-full !py-5 text-sm"
                    >
                      Amankan Sesi Bersama {b.name.split(' ')[0]}
                    </Link>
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
