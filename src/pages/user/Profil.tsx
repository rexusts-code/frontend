import { useState, useEffect } from "react";
import { UserLayout } from '../../components/layout/TataLetakPengguna';
import { ROUTES } from '../../constants/indeks';
import { useAuth } from '../../hooks/indeks';
import toast from "react-hot-toast";
import { updateProfile } from '../../api/pengguna';
import { getBookings } from '../../api/pemesanan';
import { 
  UserIcon, 
  ClipboardDocumentListIcon, 
  StarIcon,
  ChevronRightIcon,
  ClockIcon,
  PhoneIcon,
  EnvelopeIcon,
  ShieldCheckIcon
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import type { Booking } from '../../types/indeks';

export default function Profile() {
  const { user } = useAuth();
  const slug = user?.slug || 'default';
  const [activeTab, setActiveTab] = useState<'edit' | 'history'>('edit');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getBookings().then(r => {
      setBookings(r.data.data ?? r.data);
    });
  }, []);

  const stats = {
    total: bookings.length,
    active: bookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length,
    spent: bookings.filter(b => b.status === 'completed').reduce((acc, curr) => acc + (curr.final_price || 0), 0)
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(formData);
      toast.success("Profil berhasil diperbarui");
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message ?? "Gagal memperbarui profil");
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserLayout activePath={ROUTES.USER_PROFILE.replace(':slug', slug)}>
      <div className="max-w-4xl mx-auto px-6 py-12 relative">
        {/* Abstract Background Element */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="mb-16 space-y-4">
           <div className="h-0.5 w-12 bg-[#d4af37] mb-6"></div>
           <h1 className="text-5xl font-black text-white italic tracking-tighter">IDENTITAS <span className="gold-text-gradient uppercase">ELIT.</span></h1>
           <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Kelola Profil Dan Pantau Progres Gaya Anda</p>
        </div>

        {/* Header Profile Section */}
        <div className="glass-card !p-10 !rounded-[3rem] mb-12 border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/3 rounded-full blur-[100px] -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-1000" />
          
          <div className="relative flex flex-col md:flex-row md:items-center gap-10">
            <div className="relative group/avatar">
              <div className="absolute -inset-2 bg-gradient-to-br from-[#d4af37] to-[#b8960c] rounded-[2.5rem] blur-lg opacity-20 group-hover/avatar:opacity-40 transition-opacity"></div>
              <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-[#d4af37] via-[#b8960c] to-black flex items-center justify-center text-black font-black text-5xl shadow-2xl relative border border-white/10">
                {user?.name?.charAt(0) || "U"}
              </div>
            </div>
            
            <div className="flex-1 space-y-6">
              <div>
                <h2 className="text-4xl font-black text-white italic tracking-tight mb-2 uppercase">{user?.name}</h2>
                <p className="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-2">
                  <ShieldCheckIcon className="w-4 h-4" /> Member Sejak {new Date(user?.created_at || '').toLocaleDateString('id-ID', { year: 'numeric' })}
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/5 text-center group/stat hover:border-[#d4af37]/30 transition-all">
                  <p className="text-[8px] font-black uppercase tracking-widest text-gray-600 mb-2 group-hover/stat:text-[#d4af37]">Sesi</p>
                  <p className="text-white font-black italic text-xl tracking-tighter">{stats.total}</p>
                </div>
                <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/5 text-center group/stat hover:border-[#d4af37]/30 transition-all">
                  <p className="text-[8px] font-black uppercase tracking-widest text-gray-600 mb-2 group-hover/stat:text-[#d4af37]">Aktif</p>
                  <p className="text-[#d4af37] font-black italic text-xl tracking-tighter">{stats.active}</p>
                </div>
                <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/5 text-center group/stat hover:border-[#d4af37]/30 transition-all">
                  <p className="text-[8px] font-black uppercase tracking-widest text-gray-600 mb-2 group-hover/stat:text-[#d4af37]">Poin</p>
                  <p className="text-green-500 font-black italic text-xl tracking-tighter">{stats.total * 25}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-12 bg-white/[0.03] p-2 rounded-3xl border border-white/5">
          <button 
            onClick={() => setActiveTab('edit')}
            className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl transition-all ${activeTab === 'edit' ? 'bg-[#d4af37] text-black shadow-xl shadow-[#d4af37]/20' : 'text-gray-500 hover:text-white'}`}
          >
            Pengaturan Profil
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl transition-all ${activeTab === 'history' ? 'bg-[#d4af37] text-black shadow-xl shadow-[#d4af37]/20' : 'text-gray-500 hover:text-white'}`}
          >
            Aktivitas Terbaru
          </button>
        </div>

        {activeTab === 'edit' ? (
          <div className="glass-card !p-12 !rounded-[3rem] border-white/5">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 ml-2">
                    <UserIcon className="w-3 h-3 text-[#d4af37]" /> Nama Lengkap
                  </label>
                  <input
                    type="text"
                    className="w-full px-6 py-5 bg-black/50 border border-white/5 rounded-[1.5rem] focus:border-[#d4af37] focus:outline-none text-white transition-all italic font-medium placeholder-gray-800"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 ml-2">
                    <PhoneIcon className="w-3 h-3 text-[#d4af37]" /> Nomor Telepon
                  </label>
                  <input
                    type="text"
                    className="w-full px-6 py-5 bg-black/50 border border-white/5 rounded-[1.5rem] focus:border-[#d4af37] focus:outline-none text-white transition-all italic font-medium placeholder-gray-800"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="0812xxxx"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 ml-2">
                  <EnvelopeIcon className="w-3 h-3 text-[#d4af37]" /> Alamat Email (Permanen)
                </label>
                <input
                  type="email"
                  className="w-full px-6 py-5 bg-black/20 border border-white/5 rounded-[1.5rem] text-gray-700 cursor-not-allowed italic font-medium"
                  value={formData.email}
                  disabled
                />
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-premium w-full !py-6 text-[10px] tracking-[0.4em] disabled:opacity-50"
                >
                  {loading ? "MENYINKRONKAN..." : "PERBARUI IDENTITAS GAYA"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.slice(0, 5).length === 0 ? (
              <div className="glass-card !p-20 text-center border-white/5 !rounded-[3rem]">
                <ClipboardDocumentListIcon className="w-16 h-16 text-gray-800 mx-auto mb-8" />
                <p className="text-gray-600 font-black uppercase tracking-[0.3em] text-[10px]">Belum Ada Jejak Transformasi Ditemukan</p>
                <Link to={ROUTES.USER_BOOKING.replace(':slug', slug)} className="btn-premium inline-block mt-10 !px-10 !py-4 text-[9px]">Mulai Perjalanan Anda</Link>
              </div>
            ) : (
              <>
                {bookings.slice(0, 5).map((b) => (
                  <div key={b.id} className="glass-card !p-8 !rounded-[2rem] border-white/5 flex items-center justify-between group hover:border-[#d4af37]/30 transition-all duration-500">
                    <div className="flex items-center gap-8">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-500 shadow-xl flex-shrink-0">
                        <ClockIcon className="w-8 h-8 text-[#d4af37] group-hover:text-black" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-black text-white italic tracking-tight mb-1 group-hover:text-[#d4af37] transition-colors">{b.service?.name}</h4>
                        <p className="text-[9px] font-black uppercase tracking-widest text-gray-600">{new Date(b.booking_date || b.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                      </div>
                    </div>
                    <Link to={ROUTES.USER_BOOKING_DETAIL.replace(':slug', slug).replace(':id', b.id.toString())} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 group-hover:text-[#d4af37] group-hover:border-[#d4af37]/30 transition-all duration-500">
                      <ChevronRightIcon className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                ))}
                <Link to={ROUTES.USER_HISTORY.replace(':slug', slug)} className="w-full py-6 bg-white/[0.03] border border-white/5 text-gray-500 hover:text-white hover:border-[#d4af37]/30 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.4em] text-center transition-all block italic">
                  LIHAT SEMUA RIWAYAT GAYA
                </Link>
              </>
            )}
          </div>
        )}

        {/* Loyalty Section */}
        <div className="mt-20 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#d4af37] to-[#b8960c] rounded-[3rem] blur opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div className="relative glass-card !p-12 !rounded-[3rem] border-white/10 flex flex-col md:flex-row items-center gap-12 bg-gradient-to-br from-black/80 to-[#d4af37]/5">
            <div className="w-24 h-24 rounded-[2rem] bg-[#d4af37] flex items-center justify-center flex-shrink-0 shadow-2xl rotate-3 group-hover:rotate-6 transition-transform">
              <StarIcon className="w-12 h-12 text-black" />
            </div>
            <div className="text-center md:text-left space-y-4">
              <h3 className="text-3xl font-black text-white italic tracking-tighter">KEISTIMEWAAN <span className="gold-text-gradient uppercase">PROGRAM LOYALITAS.</span></h3>
              <p className="text-gray-500 text-xs leading-relaxed font-medium italic">
                Setiap booking yang selesai adalah investasi untuk poin gaya Anda. Kumpulkan poin untuk membuka akses ke layanan eksklusif, voucher khusus, dan prioritas reservasi maestro.
              </p>
            </div>
            <div className="flex-shrink-0">
              <button className="btn-premium !bg-white/5 !text-white hover:!bg-white/10 !border-white/10 !px-10 !py-4 text-[9px] tracking-widest">PELAJARI ELIT</button>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
