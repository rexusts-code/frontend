import { useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import { ROUTES } from '../../constants/indeks';
import toast from "react-hot-toast";
import { EyeIcon, XMarkIcon } from '../../icons/indeks';
import { resetPassword } from '../../api/otentikasi';

export default function Reset() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({ 
    email: "", 
    password: "", 
    confirmPassword: "" 
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Password tidak sama");
      return;
    }
    
    setLoading(true);
    try {
      await resetPassword({
        token: token || "",
        email: formData.email,
        password: formData.password,
        password_confirmation: formData.confirmPassword
      } as any);
      toast.success("Password berhasil direset");
      navigate(ROUTES.LOGIN);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Gagal mereset password");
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
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8960c] text-black font-bold text-2xl mb-4">
            🔒
          </div>
          <h2 className="text-3xl font-bold text-white">Reset Password</h2>
          <p className="mt-2 text-gray-400 text-sm">Buat password baru untuk akun kamu</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs uppercase text-gray-500 font-bold mb-2 ml-1 tracking-widest">Email</label>
            <input type="email" placeholder="nama@email.com" className="input-premium" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </div>

          <div>
            <label className="block text-xs uppercase text-gray-500 font-bold mb-2 ml-1 tracking-widest">Password Baru</label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} placeholder="Minimal 8 karakter" className="input-premium pr-12" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
              <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <XMarkIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase text-gray-500 font-bold mb-2 ml-1 tracking-widest">Konfirmasi Password</label>
            <div className="relative">
              <input type={showConfirm ? "text" : "password"} placeholder="Ulangi password" className="input-premium pr-12" value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} required />
              <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300" onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? <XMarkIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-premium w-full py-4 mt-2">
            {loading ? "Memproses..." : "Reset Password"}
          </button>

          <Link to={ROUTES.LOGIN} className="block text-center text-gray-500 hover:text-[#d4af37] transition-colors text-sm font-bold uppercase tracking-widest mt-4">
            ← Kembali ke Login
          </Link>
        </form>
      </div>
    </div>
  );
}
