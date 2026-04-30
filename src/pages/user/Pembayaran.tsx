import { useState, useRef, useEffect } from "react";
import { UserLayout } from '../../components/layout/TataLetakPengguna';
import { ROUTES } from '../../constants/indeks';
import { useNavigate, useLocation } from "react-router-dom";
import { createPayment } from '../../api/pembayaran';
import { applyVoucher as apiApplyVoucher } from '../../api/voucher';
import {
  CreditCardIcon,
  BanknotesIcon,
  QrCodeIcon,
  DevicePhoneMobileIcon,
  TagIcon,
  CloudArrowUpIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from '../../hooks/indeks';
import toast from "react-hot-toast";
import { client } from '../../api/klien';
import { formatRupiah } from '../../utils/format';
import { getFileUrl } from '../../utils/format';

const paymentMethods = [
  {
    id: "qris",
    name: "QRIS",
    desc: "Scan & bayar instan",
    icon: <QrCodeIcon className="w-6 h-6" />,
  },
  {
    id: "transfer",
    name: "Transfer Bank",
    desc: "BCA, Mandiri, BNI, BRI",
    icon: <BanknotesIcon className="w-6 h-6" />,
  },
  {
    id: "ewallet",
    name: "E-Wallet",
    desc: "GoPay, OVO, Dana",
    icon: <DevicePhoneMobileIcon className="w-6 h-6" />,
  },
  {
    id: "cash",
    name: "Bayar di Tempat",
    desc: "Cash saat datang",
    icon: <CreditCardIcon className="w-6 h-6" />,
  },
];

export default function Payment() {
  const { user } = useAuth();
  const slug = user?.slug || "default";
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const state = location.state as { bookingId?: number; method?: string } | null;
  const bookingId = state?.bookingId;

  const [selectedMethod, setSelectedMethod] = useState(state?.method || "");
  const [voucherCode, setVoucherCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [evidence, setEvidence] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [bookingData, setBookingData] = useState<{total_price: number, final_price: number, discount: number, service?: {name: string}} | null>(null);
  
  const bookingTotal = bookingData?.total_price || 0;
  const voucherDiscount = bookingData?.discount || 0;
  const total = bookingData?.final_price || bookingTotal;

  useEffect(() => {
    if (bookingId) {
      client.get(`/bookings/${bookingId}`).then(r => {
        setBookingData(r.data.data ?? r.data);
      });
    }
  }, [bookingId]);

  // Handler untuk input file
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("File terlalu besar (maks 2MB)");
        return;
      }
      setEvidence(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loadingSettings, setLoadingSettings] = useState(true);

  // Fetch settings for payment details
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const r = await client.get('/settings');
        const data = (r.data.data ?? r.data);
        const map = data.reduce((acc: any, s: any) => {
          acc[s.key] = s.value;
          return acc;
        }, {});

        // Parse JSON strings if necessary
        if (typeof map.manual_banks === 'string' && map.manual_banks.trim().startsWith('[')) {
          try { map.manual_banks = JSON.parse(map.manual_banks); } catch (e) { console.error(e); }
        }
        if (typeof map.manual_wallets === 'string' && map.manual_wallets.trim().startsWith('[')) {
          try { map.manual_wallets = JSON.parse(map.manual_wallets); } catch (e) { console.error(e); }
        }

        setSettings(map);
      } catch (err) {
        console.error("Gagal memuat informasi pembayaran", err);
      } finally {
        setLoadingSettings(false);
      }
    };
    fetchSettings();
  }, []);

  const handlePay = async () => {
    if (!bookingId) {
      toast.error("Booking tidak ditemukan. Silakan ulangi booking.");
      return;
    }
    if (!selectedMethod) {
      toast.error("Pilih metode pembayaran");
      return;
    }
    if (selectedMethod !== "cash" && !evidence) {
      toast.error("Silakan upload bukti pembayaran terlebih dahulu");
      return;
    }

    setLoading(true);
    try {
      await createPayment(bookingId, {
        booking_id: bookingId,
        method: selectedMethod,
        voucher_code: voucherCode || undefined,
        evidence: evidence,
      });

      toast.success(selectedMethod === 'cash' ? "Booking berhasil dikonfirmasi!" : "Bukti pembayaran berhasil dikirim!");
      navigate(ROUTES.USER_HISTORY.replace(':slug', slug));
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || "Terjadi kesalahan saat memproses pembayaran");
    } finally {
      setLoading(false);
    }
  };

  const applyVoucher = async () => {
    if (!voucherCode) return;
    if (!bookingId) {
      toast.error("Booking tidak ditemukan");
      return;
    }
    
    setLoading(true);
    try {
      const r = await apiApplyVoucher(voucherCode, bookingId);
      toast.success(`Voucher berhasil diterapkan! Diskon: ${formatRupiah(r.data.discount_amount)}`);
      // Re-fetch booking data to show updated total
      const response = await client.get(`/bookings/${bookingId}`);
      setBookingData(response.data.data ?? response.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Kode voucher tidak valid");
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserLayout activePath={ROUTES.USER_PAYMENT.replace(':slug', slug)}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Pembayaran</h1>
        <p className="text-gray-400 mb-8">
          Selesaikan pembayaran untuk konfirmasi booking
        </p>

        {/* Ringkasan & Voucher (Tetap Sama) */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5 mb-6">
          <h3 className="font-bold text-white mb-3">Ringkasan Booking</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">{bookingData?.service?.name || 'Layanan Barber'}</span>
              <span className="text-white">
                {formatRupiah(bookingTotal)}
              </span>
            </div>
            {voucherDiscount > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-500">Diskon Voucher</span>
                <span className="text-green-400">
                  -{formatRupiah(voucherDiscount)}
                </span>
              </div>
            )}
              <div className="flex justify-between pt-3 border-t border-gray-800">
                <span className="text-gray-400 font-semibold">Total</span>
                <span className="text-[#d4af37] font-bold text-xl">
                  {formatRupiah(total)}
                </span>
              </div>
          </div>
        </div>

        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5 mb-6">
          <h3 className="font-bold text-white mb-3 flex items-center gap-2">
            <TagIcon className="w-5 h-5 text-[#d4af37]" /> Kode Voucher
          </h3>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Contoh: HAIRCUT20"
              value={voucherCode}
              onChange={(e) => setVoucherCode(e.target.value)}
              className="flex-1 px-4 py-3 bg-[#111] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white placeholder-gray-600 uppercase transition-colors"
            />
            <button
              onClick={applyVoucher}
              className="px-5 py-3 border border-[#d4af37] text-[#d4af37] font-medium rounded-xl hover:bg-[#d4af37]/10 transition-colors"
            >
              Pakai
            </button>
          </div>
        </div>

        {/* Metode Pembayaran */}
        {!state?.method && (
          <div className="bg-[#111] border border-gray-800 rounded-2xl p-5 mb-6">
            <h3 className="font-bold text-white mb-4">Metode Pembayaran</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {paymentMethods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    setSelectedMethod(m.id);
                    setEvidence(null);
                    setPreviewUrl(null);
                  }}
                  className={`p-4 rounded-xl border text-left transition-all ${selectedMethod === m.id ? "border-[#d4af37] bg-[#d4af37]/5" : "border-gray-800 hover:border-gray-700"}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedMethod === m.id ? "bg-[#d4af37] text-black" : "bg-gray-800 text-gray-400"}`}
                    >
                      {m.icon}
                    </div>
                    <div>
                      <p className="font-medium text-white text-sm">{m.name}</p>
                      <p className="text-gray-500 text-xs">{m.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {state?.method && (
          <div className="bg-[#111] border border-[#d4af37]/20 rounded-2xl p-5 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#d4af37] text-black flex items-center justify-center">
                {paymentMethods.find(m => m.id === selectedMethod)?.icon}
              </div>
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Metode Terpilih</p>
                <p className="text-white font-bold text-lg">{paymentMethods.find(m => m.id === selectedMethod)?.name}</p>
              </div>
            </div>
            <button onClick={() => navigate(-1)} className="text-[#d4af37] text-sm hover:underline">Ganti</button>
          </div>
        )}

        {/* Instruksi Pembayaran Dinamis */}
        {selectedMethod && selectedMethod !== "cash" && (
          <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 mb-6 animate-in fade-in slide-in-from-top-4">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-[#d4af37]" /> Instruksi Pembayaran
            </h3>
            
            {selectedMethod === "qris" && (
              <div className="text-center space-y-4">
                <p className="text-gray-400 text-sm">Silakan scan kode QRIS di bawah ini menggunakan aplikasi pembayaran favorit Anda.</p>
                <div className="bg-white p-4 rounded-2xl inline-block mx-auto">
                  {settings.qris_image ? (
                    <img 
                      src={getFileUrl(settings.qris_image)} 
                      alt="QRIS" 
                      className="w-48 h-48 object-contain"
                    />
                  ) : (
                    <div className="w-48 h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-xs">QRIS belum tersedia</div>
                  )}
                </div>
              </div>
            )}

            {selectedMethod === "transfer" && (
              <div className="space-y-4">
                <p className="text-gray-400 text-sm">Silakan transfer pembayaran Anda ke salah satu rekening bank berikut:</p>
                <div className="space-y-3">
                  {Array.isArray(settings.manual_banks) && (settings.manual_banks as any).length > 0 ? (
                    (settings.manual_banks as any).map((b: any, i: number) => (
                      <div key={i} className="bg-[#0a0a0a] p-5 rounded-2xl border border-gray-800 hover:border-[#d4af37]/30 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-[#d4af37] text-xs font-bold uppercase tracking-widest">{b.bank}</p>
                          <button onClick={() => { navigator.clipboard.writeText(b.number); toast.success("Nomor rekening disalin"); }} className="text-[10px] text-gray-500 hover:text-white uppercase font-bold">Salin</button>
                        </div>
                        <p className="text-white font-mono text-xl mb-1">{b.number}</p>
                        <p className="text-gray-500 text-xs">a/n {b.name}</p>
                      </div>
                    ))
                  ) : (
                    <div className="bg-[#0a0a0a] p-5 rounded-2xl border border-gray-800 text-center">
                      <p className="text-gray-500 text-sm italic">Belum ada rekening bank yang diatur oleh admin</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedMethod === "ewallet" && (
              <div className="space-y-4">
                <p className="text-gray-400 text-sm">Silakan lakukan pembayaran ke salah satu nomor E-Wallet berikut:</p>
                <div className="space-y-3">
                  {Array.isArray(settings.manual_wallets) && (settings.manual_wallets as any).length > 0 ? (
                    (settings.manual_wallets as any).map((w: any, i: number) => (
                      <div key={i} className="bg-[#0a0a0a] p-5 rounded-2xl border border-gray-800 hover:border-[#d4af37]/30 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-[#d4af37] text-xs font-bold uppercase tracking-widest">{w.provider}</p>
                          <button onClick={() => { navigator.clipboard.writeText(w.number); toast.success("Nomor HP disalin"); }} className="text-[10px] text-gray-500 hover:text-white uppercase font-bold">Salin</button>
                        </div>
                        <p className="text-white font-mono text-xl mb-1">{w.number}</p>
                        <p className="text-gray-500 text-xs">a/n {w.name}</p>
                      </div>
                    ))
                  ) : (
                    <div className="bg-[#0a0a0a] p-5 rounded-2xl border border-gray-800 text-center">
                      <p className="text-gray-500 text-sm italic">Belum ada nomor e-wallet yang diatur oleh admin</p>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <div className="mt-6 pt-4 border-t border-gray-800">
              <p className="text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-2">Penting:</p>
              <ul className="text-gray-500 text-xs space-y-1 list-disc ml-4">
                <li>Pastikan nominal transfer sesuai dengan total tagihan</li>
                <li>Simpan bukti transfer untuk diupload di bawah</li>
                <li>Booking akan dikonfirmasi manual oleh admin</li>
              </ul>
            </div>
          </div>
        )}

        {/* Upload Bukti Pembayaran (Muncul jika bukan Cash) */}
        {selectedMethod && selectedMethod !== "cash" && (
          <div className="bg-[#111] border border-gray-800 rounded-2xl p-5 mb-6 animate-in fade-in slide-in-from-top-4">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <CloudArrowUpIcon className="w-5 h-5 text-[#d4af37]" /> Upload
              Bukti Transfer
            </h3>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />

            {!previewUrl ? (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-gray-800 rounded-2xl py-10 flex flex-col items-center justify-center hover:border-[#d4af37]/50 transition-colors group"
              >
                <CloudArrowUpIcon className="w-10 h-10 text-gray-600 group-hover:text-[#d4af37] mb-2" />
                <p className="text-gray-500 text-sm">
                  Klik untuk upload gambar (JPG/PNG)
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  Maksimal ukuran file 2MB
                </p>
              </button>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-gray-800">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-48 object-cover opacity-50"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
                  <CheckCircleIcon className="w-12 h-12 text-green-400 mb-2" />
                  <p className="text-white font-medium text-sm">
                    Gambar terpilih
                  </p>
                  <button
                    onClick={() => {
                      setEvidence(null);
                      setPreviewUrl(null);
                    }}
                    className="mt-2 text-xs text-red-400 underline"
                  >
                    Ganti Gambar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tombol Kirim */}
        <button
          onClick={handlePay}
          disabled={loading}
          className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all disabled:opacity-50 text-lg"
        >
          {loading
            ? "Mengirim..."
            : selectedMethod === "cash"
              ? "Konfirmasi Booking"
              : "Kirim Bukti Pembayaran"}
        </button>
      </div>
    </UserLayout>
  );
}
