import { MapPinIcon, PhoneIcon, EnvelopeIcon, ClockIcon } from "@heroicons/react/24/outline";
import { LandingLayout } from '../../components/layout/TataLetakLanding';
import { ROUTES } from '../../constants/indeks';
import { useState, useEffect } from "react";
import { client } from '../../api/klien';

export default function Contact() {
  const [settings, setSettings] = useState<any>({});

  useEffect(() => {
    client.get('/settings').then(r => {
      const data = r.data.data ?? r.data;
      const map = data.reduce((acc: any, s: any) => { acc[s.key] = s.value; return acc }, {});
      setSettings(map);
    });
  }, []);

  return (
    <LandingLayout activePath={ROUTES.CONTACT}>
      {/* ... (Hero section same as before) */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/10 to-transparent opacity-30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#d4af37] text-sm font-semibold uppercase tracking-widest">Kontak</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-3 mb-4 text-white">Hubungi Kami</h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">Ada pertanyaan? Kami siap membantu</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Info */}
            <div className="glass-card">
              <h2 className="text-2xl font-bold text-white mb-6">Informasi Kontak</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <MapPinIcon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Alamat</h3>
                    <p className="text-gray-400">{settings.shop_address || 'Jl. Raya Utama No. 123, Jakarta'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <PhoneIcon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Telepon</h3>
                    <p className="text-gray-400">{settings.shop_phone || '+62 812 3456 7890'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <EnvelopeIcon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Email</h3>
                    <p className="text-gray-400">{settings.shop_email || 'info@thebarber.com'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="glass-card">
              <h2 className="text-2xl font-bold text-white mb-6">Jam Operasional</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <ClockIcon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div className="flex-1 flex justify-between">
                    <span className="text-gray-400">Jam Operasional</span>
                    <span className="text-white font-medium">{settings.open_time || '09:00'} - {settings.close_time || '21:00'}</span>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-6 rounded-xl overflow-hidden bg-gray-900 border border-gray-800 h-64">
                {settings.map_url ? (
                  <iframe 
                    src={settings.map_url.includes('google.com/maps/embed') 
                      ? settings.map_url 
                      : `https://maps.google.com/maps?q=${encodeURIComponent(settings.shop_address || '')}&output=embed`
                    }
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-600 text-sm italic">
                    Peta belum dikonfigurasi
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </LandingLayout>
  );
}
