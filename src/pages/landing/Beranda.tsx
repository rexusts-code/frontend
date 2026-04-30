import { Link } from "react-router-dom";
import {
  ScissorsIcon,
  CalendarIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { useState, useEffect } from "react";
import { getServices } from "../../api/layanan";
import { getBarbers } from "../../api/tukangCukur";
import { StarIcon as StarSolid } from "@heroicons/react/24/solid";
import { LandingLayout } from '../../components/layout/TataLetakLanding';
import { ROUTES } from '../../constants/indeks';
import { useAuth, useSettings } from '../../hooks/indeks';
import { formatRupiah } from '../../utils/format';

export function Home() {
  const { user } = useAuth();
  const { settings } = useSettings();
  const [services, setServices] = useState<any[]>([]);
  const [barbers, setBarbers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const slug = user?.slug || "default";
  const bookingLink = user ? ROUTES.USER_BOOKING.replace(":slug", slug) : ROUTES.LOGIN;

  useEffect(() => {
    Promise.all([getServices(), getBarbers()])
      .then(([sRes, bRes]) => {
        setServices((sRes.data.data ?? sRes.data).slice(0, 4));
        setBarbers((bRes.data.data ?? bRes.data).slice(0, 3));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <LandingLayout activePath={ROUTES.HOME}>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax-like effect */}
        <div className="absolute inset-0 z-0">
          <img
            src={settings.hero_image || "https://images.unsplash.com/photo-1585747860019-8901a5c88014?w=1920&q=80"}
            alt="Luxury Barbershop Hero"
            className="w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/95 via-[#050505]/60 to-[#050505]" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl mt-20">


          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-10 leading-[0.95] md:leading-[0.9] tracking-tighter italic">
            MAHAKARYA <br />
            <span className="gold-text-gradient">SETIAP</span> <br />
            SENTUHAN
          </h1>

          <p className="text-gray-400 text-lg md:text-xl mb-16 max-w-2xl mx-auto leading-relaxed font-medium">
            {settings.shop_description || "Selamat datang di standar baru perawatan pria. Kami memadukan tradisi klasik dengan teknik modern untuk menciptakan mahakarya pada setiap potongan rambut Anda."}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Link to={bookingLink} className="btn-premium px-16 py-6 text-sm group">
              <span>Amankan Jadwal</span>
              <span className="ml-3 group-hover:translate-x-2 transition-transform inline-block">→</span>
            </Link>
            <Link to={ROUTES.SERVICES} className="btn-outline-premium">
              Eksplorasi Layanan
            </Link>
          </div>
        </div>

        {/* Floating elements for "Premium" feel */}
        <div className="absolute top-1/4 right-10 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-3xl animate-float-premium" />
        <div className="absolute bottom-1/4 left-10 w-48 h-48 bg-[#d4af37]/3 rounded-full blur-3xl animate-float-premium" style={{ animationDelay: '2s' }} />
      </section>

      {/* Philosophy Section */}
      <section className="py-40 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#d4af37] to-transparent opacity-10 rounded-[3rem] blur-2xl group-hover:opacity-20 transition-all duration-700"></div>
              <div className="relative rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80"
                  alt="Ritual Pria"
                  className="relative rounded-[3rem] shadow-2xl border border-white/5 grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 glass-card p-10 max-w-xs border-[#d4af37]/20 hidden md:block">
                <h4 className="text-[#d4af37] text-4xl font-black italic mb-2">15+</h4>
                <p className="text-white font-black uppercase tracking-widest text-[10px]">Tahun Pengalaman Master</p>
              </div>
            </div>

            <div className="space-y-12">
              <div className="space-y-4">
                <span className="text-[#d4af37] text-xs font-black uppercase tracking-[0.5em]">Filosofi Kami</span>
                <h2 className="text-4xl md:text-5xl font-black text-white leading-tight italic">Eksklusivitas <br /> Bukanlah Pilihan, <br />Tapi Standar.</h2>
              </div>
              <p className="text-gray-500 text-lg leading-relaxed">
                Di {settings.shop_name || 'TheBarber'}, kami tidak sekadar memotong rambut; kami membentuk identitas. Setiap layanan adalah sebuah ritual yang dirancang khusus untuk memberikan kenyamanan maksimal dan hasil yang tak tertandingi bagi setiap pria.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#d4af37]"><ScissorsIcon className="w-6 h-6" /></div>
                  <h4 className="text-white font-black uppercase tracking-widest text-xs">Peralatan Presisi</h4>
                  <p className="text-gray-600 text-xs leading-relaxed">Kami hanya menggunakan instrumen terbaik dunia untuk hasil yang sempurna.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#d4af37]"><ClockIcon className="w-6 h-6" /></div>
                  <h4 className="text-white font-black uppercase tracking-widest text-xs">Akses Prioritas</h4>
                  <p className="text-gray-600 text-xs leading-relaxed">Sistem reservasi pintar yang menghargai setiap detik waktu berharga Anda.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-40 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
            <div className="space-y-4">
              <span className="text-[#d4af37] text-xs font-black uppercase tracking-[0.5em]">Menu Layanan Eksklusif</span>
              <h2 className="text-4xl md:text-5xl font-black text-white italic">Ritual Perawatan.</h2>
            </div>
            <Link to={ROUTES.SERVICES} className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-[#d4af37] transition-all border-b border-gray-800 pb-2">Lihat Daftar Lengkap</Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <div key={i} className="glass-card p-0 overflow-hidden group hover:border-[#d4af37]/30 transition-all duration-500">
                <div className="h-72 overflow-hidden relative">
                  <img
                    src={s.image || s.img}
                    alt={s.name || s.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 grayscale-[30%] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-6 left-8">
                    <span className="text-[#d4af37] font-black text-xl italic">{formatRupiah(s.price as number, 'short')}</span>
                  </div>
                </div>
                <div className="p-10 space-y-4">
                  <h3 className="text-xl font-black text-white italic tracking-tight">{s.name || s.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed font-medium line-clamp-2">{s.description || s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Barber Team Section */}
      <section className="py-40 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="space-y-4 mb-24">
            <span className="text-[#d4af37] text-xs font-black uppercase tracking-[0.5em]">Para Seniman</span>
            <h2 className="text-4xl md:text-5xl font-black text-white italic">Temui Para Maestro.</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {barbers.map((b, i) => (
              <div key={i} className="glass-card group hover:border-[#d4af37]/40 p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-1000" />
                <div className="relative inline-block mb-10">
                  <div className="absolute -inset-2 bg-gradient-to-r from-[#d4af37] to-[#b8960c] opacity-0 group-hover:opacity-100 rounded-full blur-lg transition-all duration-700"></div>
                  <div className="w-40 h-40 rounded-full overflow-hidden relative border-2 border-white/5 shadow-2xl">
                    <img
                      src={b.avatar || b.img}
                      alt={b.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-white italic mb-2 tracking-tight group-hover:gold-text-gradient transition-all">{b.name}</h3>
                <p className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.3em] mb-8">{b.nickname || b.specialty}</p>
                <div className="flex items-center justify-center gap-4 mb-10 bg-white/[0.03] py-4 rounded-2xl border border-white/5">
                  <StarSolid className="w-4 h-4 text-[#d4af37]" />
                  <span className="text-white font-black text-sm">{b.rating || "5.0"}</span>
                  <div className="w-1 h-1 rounded-full bg-gray-700"></div>
                  <span className="text-gray-500 font-black text-[10px] uppercase tracking-widest">{b.total_reviews || b.cuts || "0"} Konsultasi</span>
                </div>
                <Link to={bookingLink} className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-all border-b border-transparent hover:border-white pb-1 text-center block w-full">Amankan Sesi</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-60 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1512690196252-75aa4001e460?auto=format&fit=crop&q=80" alt="CTA" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-12">
          <h2 className="text-5xl md:text-7xl font-black text-white italic leading-tight">Tingkatkan <br /><span className="gold-text-gradient">Karisma Anda.</span></h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto font-medium">
            Jangan biarkan penampilan Anda menjadi biasa saja. Bergabunglah dengan elite dan rasakan perbedaannya hari ini.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Link to={bookingLink} className="btn-premium px-20 py-8 text-sm">
              Booking Sekarang
            </Link>
          </div>
        </div>
      </section>
    </LandingLayout>
  );
}

