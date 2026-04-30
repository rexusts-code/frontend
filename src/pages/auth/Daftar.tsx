import { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth, useSettings } from '../../hooks/indeks';
import { ROUTES } from '../../constants/indeks';
import toast from "react-hot-toast";
import { EyeIcon, XMarkIcon } from '../../icons/indeks';
import { GoogleLogin } from "@react-oauth/google";

export default function Register() {
  const navigate = useNavigate();
  const { register, googleRegister, user, loading } = useAuth();
  const { settings } = useSettings();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const redirectByRole = useCallback((u: typeof user) => {
    const role = u?.role;
    const slug = u?.slug || "default";
    if (role === "admin") return ROUTES.ADMIN_DASHBOARD;
    if (role === "barber") return ROUTES.BARBER_DASHBOARD.replace(":slug", slug);
    return ROUTES.USER_DASHBOARD.replace(":slug", slug);
  }, []);

  useEffect(() => {
    if (!loading && user) {
      navigate(redirectByRole(user));
    }
  }, [user, loading, navigate, redirectByRole]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Password tidak sama");
      return;
    }
    setIsSubmitting(true);
    try {
      await register(
        formData.name,
        formData.email,
        formData.password,
        formData.confirmPassword
      );
      toast.success("Registrasi berhasil");
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || "Registrasi gagal");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: { credential?: string }) => {
    try {
      if (credentialResponse.credential) {
        await googleRegister(credentialResponse.credential);
        toast.success("Registrasi dengan Google berhasil");
      }
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || "Registrasi Google gagal");
    }
  };

  const handleGoogleError = () => {
    toast.error("Daftar Google dibatalkan atau gagal");
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden font-['Inter']">
      {/* Premium Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={settings.auth_bg || "https://images.unsplash.com/photo-1596214510298-786d7a43d340?w=1920&q=80"} 
          alt="Auth Background" 
          className="w-full h-full object-cover opacity-20 grayscale" 
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[#050505]/80 to-transparent" />
      </div>
      
      {/* Dynamic Glows */}
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#d4af37]/10 blur-[150px] rounded-full animate-pulse z-0" />

      <div className="max-w-md w-full relative z-10 my-12">
        <div className="text-center mb-12">
          <Link
            to={ROUTES.HOME}
            className="inline-block text-6xl font-black tracking-tighter mb-6 group italic"
          >
            <span className="text-white group-hover:gold-text-gradient transition-all duration-500">The</span>
            <span className="gold-text-gradient ml-1">Barber</span>
          </Link>
          <div className="space-y-4">
            <h1 className="text-4xl font-black text-white tracking-tighter italic">GABUNG ATELIER.</h1>
            <div className="h-0.5 w-12 bg-[#d4af37] mx-auto"></div>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em] leading-relaxed">Mulai Perjalanan Estetika Anda</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-card !rounded-[3rem] p-10 md:p-14 border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] relative overflow-hidden group"
        >
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#d4af37]/5 rounded-full -ml-16 -mb-16 group-hover:scale-150 transition-transform duration-1000" />
          
          <div className="space-y-6 relative z-10">
            <div className="space-y-3">
              <label className="block text-[10px] font-black text-[#d4af37] uppercase tracking-[0.3em] ml-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                className="input-premium !py-4 !bg-white/[0.02] border-white/5 focus:border-[#d4af37]/50"
                placeholder="Johnathan Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="space-y-3">
              <label className="block text-[10px] font-black text-[#d4af37] uppercase tracking-[0.3em] ml-2">
                Kontak Digital
              </label>
              <input
                type="email"
                required
                className="input-premium !py-4 !bg-white/[0.02] border-white/5 focus:border-[#d4af37]/50"
                placeholder="email@contoh.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="space-y-3">
              <label className="block text-[10px] font-black text-[#d4af37] uppercase tracking-[0.3em] ml-2">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="input-premium !py-4 !bg-white/[0.02] border-white/5 focus:border-[#d4af37]/50"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-700 hover:text-[#d4af37] transition-colors"
                >
                  {showPassword ? (
                    <XMarkIcon className="w-5 h-5" />
                  ) : (
                    <EyeIcon className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-[10px] font-black text-[#d4af37] uppercase tracking-[0.3em] ml-2">
                Konfirmasi
              </label>
              <input
                type={showPassword ? "text" : "password"}
                required
                className="input-premium !py-4 !bg-white/[0.02] border-white/5 focus:border-[#d4af37]/50"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-premium w-full !py-6 mt-6 shadow-2xl group"
            >
              <span className="flex items-center justify-center gap-3">
                {isSubmitting ? "Mendaftarkan..." : "Konfirmasi Keanggotaan"}
                <span className="group-hover:translate-x-1 transition-transform inline-block text-xl">→</span>
              </span>
            </button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5"></div>
              </div>
              <div className="relative flex justify-center text-[8px] uppercase tracking-[0.5em]">
                <span className="bg-[#050505]/0 px-4 text-gray-600 font-black">
                  Registrasi Instan
                </span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="p-[1px] rounded-full bg-white/5 hover:bg-[#d4af37] transition-all duration-700 w-full">
                <div className="bg-[#050505] rounded-full p-1">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    theme="filled_black"
                    size="large"
                    text="signup_with"
                    shape="pill"
                    width="100%"
                  />
                </div>
              </div>
            </div>

            <p className="text-center text-gray-600 text-[10px] font-black uppercase tracking-widest pt-8 border-t border-white/5">
              Sudah Menjadi Anggota?{" "}
              <Link
                to={ROUTES.LOGIN}
                className="text-[#d4af37] hover:text-white transition-colors ml-2"
              >
                Masuk Ke Akun
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

