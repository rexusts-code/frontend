import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from '../../constants/indeks';
import { UserLayout } from '../../components/layout/TataLetakPengguna';
import {
  ScissorsIcon,
  CalendarIcon,
  ClockIcon,
  UserIcon,
  CheckIcon,
  CreditCardIcon,
  BanknotesIcon,
  QrCodeIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { getServices } from '../../api/layanan';
import { getBarbers } from '../../api/tukangCukur';
import { createBooking, getOccupiedSlots } from '../../api/pemesanan';
import { useAuth, useSettings } from '../../hooks/indeks';
import { formatRupiah } from '../../utils/format';

interface Service {
  id: number;
  name: string;
  price: number;
  duration: number;
}
interface Barber {
  id: number;
  name: string;
  nickname: string;
  specialty?: string;
  avatar?: string;
  rating: number;
}

export default function Booking() {
  const { user } = useAuth();
  const slug = user?.slug || "default";
  const navigate = useNavigate();
  const { settings } = useSettings();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("");
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [occupiedSlots, setOccupiedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  useEffect(() => {
    getServices()
      .then((r) => setServices(r.data.data ?? r.data))
      .catch(() => toast.error("Gagal memuat layanan"));
    getBarbers()
      .then((r) => setBarbers(r.data.data ?? r.data))
      .catch(() => toast.error("Gagal memuat barber"));
  }, []);

  useEffect(() => {
    if (selectedBarber && selectedDate) {
      setLoadingSlots(true);
      getOccupiedSlots(selectedBarber, selectedDate)
        .then(r => setOccupiedSlots(r.data))
        .catch(() => toast.error("Gagal memuat ketersediaan slot"))
        .finally(() => setLoadingSlots(false));
    } else {
      setOccupiedSlots([]);
    }
  }, [selectedBarber, selectedDate]);


  const paymentMethods = [
    {
      id: "qris",
      name: "QRIS",
      icon: <QrCodeIcon className="w-8 h-8" />,
      desc: "Otorisasi instan",
      image: "/qris.png",
    },
    {
      id: "transfer",
      name: "Transfer Bank",
      icon: <BanknotesIcon className="w-8 h-8" />,
      desc: "Transfer antar bank",
    },
    {
      id: "ewallet",
      name: "Dompet Digital",
      icon: <DevicePhoneMobileIcon className="w-8 h-8" />,
      desc: "E-Wallet aman",
    },
    {
      id: "cash",
      name: "Bayar di Tempat",
      icon: <CreditCardIcon className="w-8 h-8" />,
      desc: "Pembayaran langsung",
    },
  ];

  const generateTimeSlots = () => {
    const start = settings.open_time || "09:00";
    const end = settings.close_time || "21:00";
    const slots = [];
    let current = parseInt(start.split(":")[0]);
    const endHour = parseInt(end.split(":")[0]);
    
    while (current < endHour) {
      slots.push(`${current.toString().padStart(2, '0')}:00`);
      current++;
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const handleSubmit = async () => {
    if (!selectedService || !selectedBarber || !selectedDate || !selectedTime || !selectedPayment) {
      toast.error("Lengkapi semua parameter reservasi");
      return;
    }
    setLoading(true);
    try {
      const response = await createBooking({
        service_id: selectedService,
        barber_id: selectedBarber,
        booking_date: selectedDate,
        booking_time: selectedTime,
      });
      toast.success("Reservasi berhasil diamankan!");
      const paymentUrl = ROUTES.USER_PAYMENT.replace(':slug', slug);
      navigate(paymentUrl, { state: { bookingId: response.data.id, method: selectedPayment } });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || "Gagal mengamankan reservasi");
    } finally {
      setLoading(false);
    }
  };

  const svc = services.find((s) => s.id === selectedService);
  const brb = barbers.find((b) => b.id === selectedBarber);

  return (
    <UserLayout activePath={ROUTES.USER_BOOKING.replace(':slug', slug)}>
        {/* Dynamic Background Element */}
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-[0.03] z-0">
           <img src="https://images.unsplash.com/photo-1585747860019-8901a5c88014?w=1920&q=80" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-4xl mx-auto space-y-16 pb-20 relative">
          {/* Step Indicator - Premium Redesign */}
          <div className="glass-card !p-10 !rounded-[3rem] border-white/10 flex justify-between items-center overflow-x-auto gap-8 no-scrollbar shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/5 via-transparent to-transparent opacity-50" />
          {["Layanan", "Barber", "Jadwal", "Ulasan", "Akses"].map((label, i) => (
            <div key={label} className="flex items-center gap-5 flex-shrink-0 relative z-10">
              <div className={`w-12 h-12 rounded-[1.2rem] flex items-center justify-center font-black italic transition-all duration-700 ${
                i + 1 <= step ? "bg-gradient-to-br from-[#d4af37] to-[#b8960c] text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-110" : "bg-white/5 text-gray-700 border border-white/5"
              }`}>
                {i + 1 < step ? <CheckIcon className="w-6 h-6" /> : i + 1}
              </div>
              <div className="flex flex-col">
                <span className={`text-[9px] font-black uppercase tracking-[0.3em] ${i + 1 <= step ? "text-white" : "text-gray-700"}`}>
                  {label}
                </span>
                <span className={`text-[7px] font-black uppercase tracking-widest ${i + 1 <= step ? "text-[#d4af37]" : "text-gray-800"}`}>Tahap 0{i+1}</span>
              </div>
              {i < 4 && <div className={`w-16 h-0.5 hidden lg:block rounded-full ${i + 1 < step ? "bg-gradient-to-r from-[#d4af37] to-white/5" : "bg-white/5"}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Service */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="mb-12 space-y-4 text-center">
              <div className="h-0.5 w-12 bg-[#d4af37] mx-auto mb-6"></div>
              <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter leading-none">PILIH <span className="gold-text-gradient">RITUAL</span> ANDA.</h2>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Tentukan Standar Penampilan Anda Hari Ini</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedService(s.id); setStep(2); }}
                  className={`glass-card !p-12 text-left group relative overflow-hidden transition-all duration-700 border-white/5 hover:border-[#d4af37]/40 ${selectedService === s.id ? "border-[#d4af37]/60 bg-[#d4af37]/10" : ""}`}
                >
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#d4af37]/5 rounded-full group-hover:scale-150 transition-transform duration-1000 blur-3xl" />
                  <div className="flex justify-between items-start mb-10 relative z-10">
                    <h3 className="text-3xl font-black text-white italic tracking-tight group-hover:gold-text-gradient transition-all">{s.name}</h3>
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-500 shadow-xl"><ScissorsIcon className="w-7 h-7" /></div>
                  </div>
                  <div className="flex items-center gap-6 text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-10 relative z-10">
                    <span className="flex items-center gap-2 border-r border-white/10 pr-6"><ClockIcon className="w-4 h-4 text-[#d4af37]" /> {s.duration} MENIT</span>
                    <span>KUALITAS TERBAIK</span>
                  </div>
                  <p className="text-white font-black italic text-3xl tracking-tighter relative z-10">{formatRupiah(s.price)}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Barber */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="mb-16 flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/5 pb-12">
              <div className="space-y-4">
                <h2 className="text-4xl font-black text-white italic tracking-tighter">PILIH <span className="gold-text-gradient">MAESTRO</span>.</h2>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Tangan Terampil Menjamin Hasil Maksimal</p>
              </div>
              <button onClick={() => setStep(1)} className="text-[10px] font-black uppercase tracking-widest text-[#d4af37] hover:text-white transition-colors flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full border border-white/10 group">
                <span className="group-hover:-translate-x-1 transition-transform">←</span> GANTI RITUAL
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {barbers.map((b) => (
                <button
                  key={b.id}
                  onClick={() => { setSelectedBarber(b.id); setStep(3); }}
                  className={`glass-card !p-12 text-center group transition-all duration-700 border-white/5 hover:border-[#d4af37]/40 !rounded-[4rem] ${selectedBarber === b.id ? "border-[#d4af37]/60 bg-[#d4af37]/10" : ""}`}
                >
                  <div className="relative inline-block mb-10">
                    <div className="absolute -inset-4 bg-gradient-to-r from-[#d4af37] to-[#b8960c] opacity-0 group-hover:opacity-40 rounded-full blur-2xl transition-all duration-1000" />
                    <div className="w-36 h-36 rounded-full overflow-hidden relative border-4 border-white/5 shadow-2xl">
                      {b.avatar ? <img src={b.avatar} alt={b.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" /> : <div className="w-full h-full bg-[#111] flex items-center justify-center text-5xl">👑</div>}
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-white italic tracking-tight mb-2 group-hover:gold-text-gradient transition-all">{b.name}</h3>
                   <p className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em] mb-8">{b.nickname || "MAESTRO PROFESIONAL"}</p>
                  <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-black/60 rounded-2xl border border-white/10 shadow-inner">
                    <span className="text-white font-black italic text-sm">⭐ {b.rating || "5.0"}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Date & Time */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="mb-16 space-y-4 text-center">
              <h2 className="text-4xl font-black text-white italic tracking-tighter">WAKTU <span className="gold-text-gradient">PRESISI</span>.</h2>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Amankan Slot Waktu Eksklusif Anda</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1 space-y-10">
                <div className="glass-card !p-10 !rounded-[2.5rem] border-white/5 shadow-2xl">
                  <label className="block text-[10px] font-black text-[#d4af37] uppercase tracking-[0.3em] mb-8 ml-2">Pilih Tanggal</label>
                  <input
                    type="date"
                    value={selectedDate}
                    min={new Date().toISOString().split("T")[0]}
                    max={(() => {
                      const d = new Date();
                      d.setDate(d.getDate() + Number(settings.max_future_days || 30));
                      return d.toISOString().split("T")[0];
                    })()}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="input-premium !bg-white/[0.02] border-white/5 !py-5"
                  />
                </div>
                <div className="glass-card !p-10 !rounded-[2.5rem] border-white/5 bg-gradient-to-br from-[#d4af37]/5 to-transparent space-y-6">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2">Konfigurasi Saat Ini</p>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                       <span className="text-white font-black italic text-sm">{svc?.name}</span>
                       <ScissorsIcon className="w-4 h-4 text-[#d4af37]" />
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-[#d4af37] text-[10px] font-black uppercase tracking-widest">{brb?.name}</span>
                       <UserIcon className="w-4 h-4 text-gray-600" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 glass-card !p-12 !rounded-[3rem] border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />
                <label className="block text-[10px] font-black text-[#d4af37] uppercase tracking-[0.4em] mb-12 ml-2">Pilihan Jendela Waktu</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
                  {timeSlots.map((t) => {
                    const isOccupied = occupiedSlots.includes(t);
                    return (
                      <button
                        key={t}
                        onClick={() => !isOccupied && setSelectedTime(t)}
                        disabled={isOccupied || loadingSlots}
                        className={`py-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 border ${
                          selectedTime === t 
                            ? "bg-gradient-to-br from-[#d4af37] to-[#b8960c] text-black border-transparent shadow-[0_10px_20px_rgba(212,175,55,0.3)] scale-105" 
                            : isOccupied 
                              ? "bg-red-500/20 border-red-500/40 text-red-500 font-bold cursor-not-allowed shadow-[inset_0_0_20px_rgba(239,68,68,0.1)]" 
                              : "bg-white/5 border-white/5 text-gray-600 hover:border-[#d4af37]/40 hover:text-white"
                        }`}
                      >
                        {t}
                        {isOccupied && <span className="block text-[6px] mt-1 opacity-80 italic tracking-widest font-black text-red-400">SUDAH DI-BOOKING</span>}
                      </button>
                    );
                  })}

                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12">
              <button onClick={() => setStep(2)} className="text-[10px] font-black uppercase tracking-widest text-gray-600 hover:text-white transition-all flex items-center gap-3 group">
                <span className="group-hover:-translate-x-1 transition-transform">←</span> KEMBALI KE MAESTRO
              </button>
              <button
                onClick={() => selectedDate && selectedTime && setStep(4)}
                disabled={!selectedDate || !selectedTime}
                className="btn-premium !px-16 !py-5 shadow-2xl group"
              >
                KONFIRMASI JADWAL <span className="group-hover:translate-x-1 transition-transform inline-block ml-3">→</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Finalize */}
        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 max-w-2xl mx-auto">
            <div className="text-center mb-20 space-y-6">
              <div className="h-0.5 w-12 bg-[#d4af37] mx-auto mb-6"></div>
              <h2 className="text-4xl font-black text-white italic tracking-tighter leading-none">ULASAN <span className="gold-text-gradient">AKHIR</span>.</h2>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Verifikasi Detail Sebelum Finalisasi</p>
            </div>

            <div className="glass-card !p-16 !rounded-[4rem] border-white/10 space-y-12 relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-[100px] -mr-32 -mt-32" />
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[100px] -ml-32 -mb-32" />
               
               <div className="space-y-12 relative z-10">
                 {[
                   { label: "Pilihan Layanan", value: svc?.name, sub: `Pengerjaan Presisi ${svc?.duration} Menit` },
                   { label: "Spesialis Maestro", value: brb?.name, sub: "Profesional Terverifikasi" },
                   { label: "Jadwal", value: `${selectedDate} @ ${selectedTime}`, sub: "Garansi Ketepatan Waktu" }
                 ].map((item, i) => (
                   <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/5 pb-10 last:border-0 last:pb-0 gap-4">
                     <div className="space-y-3">
                       <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#d4af37]/60">{item.label}</p>
                       <p className="text-white font-black italic text-2xl tracking-tight">{item.value}</p>
                     </div>
                     <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600 bg-white/5 px-4 py-2 rounded-full border border-white/5">{item.sub}</p>
                   </div>
                 ))}
               </div>

               <div className="pt-12 flex flex-col md:flex-row items-center justify-between border-t border-[#d4af37]/30 gap-8 relative z-10">
                 <span className="text-gray-500 font-black italic text-2xl">Total Investasi</span>
                 <span className="gold-text-gradient font-black italic text-5xl tracking-tighter leading-none">{formatRupiah(svc?.price || 0)}</span>
               </div>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
              <button onClick={() => setStep(3)} className="btn-outline-premium !rounded-[2.5rem] !py-5">SESUAIKAN DETAIL</button>
              <button onClick={() => setStep(5)} className="btn-premium !rounded-[2.5rem] !py-5 shadow-2xl">AMANKAN SESI SEKARANG</button>
            </div>
          </div>
        )}

        {/* Step 5: Securing (Payment Selection) */}
        {step === 5 && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="text-center mb-20 space-y-6">
              <div className="h-0.5 w-12 bg-[#d4af37] mx-auto mb-6"></div>
              <h2 className="text-4xl font-black text-white italic tracking-tighter leading-none">METODE <span className="gold-text-gradient">PELUNASAN</span>.</h2>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Pilih Cara Pengamanan Reservasi Anda</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {paymentMethods.map((pm) => (
                <button
                  key={pm.id}
                  onClick={() => setSelectedPayment(pm.id)}
                  className={`glass-card !p-12 text-center group relative overflow-hidden transition-all duration-700 border-white/5 hover:border-[#d4af37]/40 !rounded-[3rem] ${selectedPayment === pm.id ? "border-[#d4af37]/60 bg-[#d4af37]/10" : ""}`}
                >
                  <div className="flex flex-col items-center gap-8 relative z-10">
                    <div className={`text-[#d4af37] transition-all duration-700 group-hover:scale-125 group-hover:rotate-6 bg-white/5 p-6 rounded-[2rem] border border-white/5 shadow-2xl`}>{pm.icon}</div>
                    <div>
                      <h4 className="text-white font-black italic text-xl mb-3 tracking-tight group-hover:gold-text-gradient transition-all">{pm.name}</h4>
                      <p className="text-gray-600 text-[9px] font-black uppercase tracking-widest">{pm.desc}</p>
                    </div>
                    {selectedPayment === pm.id && (
                       <div className="absolute top-0 right-0 bg-[#d4af37] text-black p-1.5 rounded-full shadow-lg">
                          <CheckIcon className="w-4 h-4 font-black" />
                       </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="max-w-md mx-auto space-y-10">
              <button
                onClick={handleSubmit}
                disabled={loading || !selectedPayment}
                className="btn-premium w-full !py-7 !text-xs tracking-[0.4em] shadow-[0_20px_50px_rgba(212,175,55,0.3)] group"
              >
                <span className="flex items-center justify-center gap-4">
                  {loading ? "MENGOTORISASI..." : "SELESAIKAN RESERVASI"}
                  {!loading && <span className="group-hover:translate-x-1 transition-transform inline-block text-xl">→</span>}
                </span>
              </button>
              <button onClick={() => setStep(4)} className="w-full text-[9px] font-black uppercase tracking-[0.3em] text-gray-700 hover:text-white transition-all text-center block">BATALKAN PROSES INI</button>
            </div>
          </div>
        )}
      </div>
    </UserLayout>
  );
}

