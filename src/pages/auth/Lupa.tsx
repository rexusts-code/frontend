import { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from '../../constants/indeks';
import toast from "react-hot-toast";
import { forgotPassword } from '../../api/otentikasi';

export default function Forgot() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await forgotPassword({ email });
      setSent(true);
      toast.success("Email reset dikirim");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal mengirim email reset");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0a0a0a]">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      </div>

      <div className="max-w-md w-full space-y-8 relative">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8960c] text-black font-bold text-2xl mb-4">
            🔑
          </div>
          <h2 className="text-3xl font-bold text-white">Lupa Password?</h2>
          <p className="mt-2 text-gray-400 text-sm">
            Masukkan email kamu, kami akan kirim link reset
          </p>
        </div>

        {sent ? (
          <div className="text-center space-y-4">
            <div className="p-6 rounded-2xl border border-green-900/50 bg-green-900/10">
              <p className="text-green-400 font-medium">Email berhasil dikirim!</p>
              <p className="text-gray-400 text-sm mt-1">Cek inbox {email} untuk reset password</p>
            </div>
            <Link to={ROUTES.LOGIN} className="inline-block text-[#d4af37] hover:underline text-sm">
              ← Kembali ke Login
            </Link>
          </div>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs uppercase text-gray-500 font-bold mb-2 ml-1 tracking-widest">Alamat Email</label>
              <input
                type="email"
                placeholder="nama@email.com"
                className="input-premium"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-premium w-full py-4"
            >
              {loading ? "Mengirim..." : "Kirim Link Reset"}
            </button>

            <Link to={ROUTES.LOGIN} className="block text-center text-gray-500 hover:text-[#d4af37] transition-colors text-sm font-bold uppercase tracking-widest">
              ← Kembali ke Login
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
