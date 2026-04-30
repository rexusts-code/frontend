import { LandingLayout } from '../../components/layout/TataLetakLanding';
import { ROUTES } from '../../constants/indeks';
import { SparklesIcon, ShieldCheckIcon, HeartIcon } from "@heroicons/react/24/outline";
import { useSettings } from '../../hooks/indeks';

export default function About() {
  const { settings } = useSettings();
  const values = settings.shop_values || [
    { 
      label: "Kualitas Premium", 
      desc: "Kami hanya menggunakan produk perawatan rambut terbaik dunia untuk memastikan hasil maksimal bagi setiap pelanggan." 
    },
    { 
      label: "Kebersihan Terjamin", 
      desc: "Seluruh peralatan kami disterilisasi secara berkala mengikuti standar kesehatan tertinggi demi kenyamanan Anda." 
    },
    { 
      label: "Pelayanan Sepenuh Hati", 
      desc: "Bagi kami, Anda bukan sekadar pelanggan, melainkan tamu kehormatan yang layak mendapatkan perhatian detail terbaik." 
    },
  ];

  return (
    <LandingLayout activePath={ROUTES.ABOUT}>
      {/* Hero */}
      <section className="relative pt-48 pb-24 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 z-0">
          <img 
            src={settings.about_bg || "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=1920&q=80"} 
            alt="Interior Barbershop" 
            className="w-full h-full object-cover opacity-10 scale-105 grayscale" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/95 via-[#050505]/60 to-[#050505]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-block px-6 py-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full">
            <span className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em]">Warisan Estetika Pria</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter leading-none">
            LEGASI <span className="gold-text-gradient">KAMI.</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed italic">
            "Lebih dari sekadar memotong rambut, kami membangun identitas dan rasa percaya diri setiap pria."
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card !p-12 md:!p-20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/3 rounded-full blur-[100px] -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-1000" />
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="h-0.5 w-12 bg-[#d4af37]"></div>
                <h2 className="text-4xl font-black text-white italic tracking-tighter">FILOSOFI <br /> <span className="gold-text-gradient uppercase">{settings.shop_name || 'THEBARBER'}</span></h2>
                <div className="space-y-6 text-gray-400 text-sm leading-relaxed italic">
                  <p>
                    {settings.shop_name || 'TheBarber'} lahir dari visi sederhana: mengembalikan ritual perawatan pria ke tempat semestinya—sebagai momen sakral untuk meremajakan diri dan merayakan gaya pribadi.
                  </p>
                  <p>
                    Setiap barber kami adalah seniman yang telah melewati seleksi ketat dan pelatihan intensif. Mereka tidak hanya ahli dalam teknik pemotongan, tetapi juga pakar dalam memahami karakter wajah dan kebutuhan unik setiap individu.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-[#d4af37]/10 blur-2xl rounded-full" />
                <img 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80" 
                  alt="Karya Maestro" 
                  className="relative rounded-[2.5rem] shadow-2xl border border-white/5" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-[#d4af37] text-xs font-black uppercase tracking-[0.5em] mb-4 block">Nilai-Nilai Utama</span>
            <h2 className="text-5xl font-black text-white italic">Mengapa Memilih Kami?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((v: any, i: number) => (
              <div key={i} className="glass-card group hover:border-[#d4af37]/30 transition-all p-12 text-center">
                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-10 group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-500 shadow-xl border border-white/5">
                   {i === 0 ? <SparklesIcon className="w-8 h-8" /> : i === 1 ? <ShieldCheckIcon className="w-8 h-8" /> : <HeartIcon className="w-8 h-8" />}
                </div>
                <h3 className="text-xl font-black text-white italic mb-4 tracking-tight group-hover:gold-text-gradient transition-all uppercase">{v.label}</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-medium italic">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "10k+", label: "KLIEN PUAS" },
              { value: "15+", label: "MASTER BARBER" },
              { value: "4.9", label: "RATING GOOGLE" },
              { value: "100%", label: "PRESISI GAYA" },
            ].map((s, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="text-5xl font-black italic gold-text-gradient tracking-tighter">{s.value}</div>
                <div className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LandingLayout>
  );
}
