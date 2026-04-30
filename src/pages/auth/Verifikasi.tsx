import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ROUTES } from '../../constants/indeks';
import toast from "react-hot-toast";

export function Verify() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const navigate = useNavigate();

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = code.join("");
    if (otpCode.length !== 6) {
      toast.error("Kode verifikasi harus 6 digit");
      return;
    }
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Email berhasil diverifikasi!");
      navigate("/");
    } catch {
      toast.error("Kode verifikasi tidak valid");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (timeLeft > 0) return;
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setTimeLeft(60);
      toast.success("Kode verifikasi telah dikirim ulang");
    } catch {
      toast.error("Gagal mengirim ulang kode");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0a0a0a]">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      </div>

      <div className="max-w-md w-full relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8960c] text-black font-bold text-2xl mb-4">
            ✉️
          </div>
          <h1 className="text-3xl font-bold text-white">Verifikasi Email</h1>
          <p className="text-gray-400 mt-2">Masukkan kode yang dikirim ke email kamu</p>
        </div>

        <div className="p-8 rounded-2xl border border-gray-800 bg-[#111]">
          <div className="flex justify-center gap-3 mb-6">
            {code.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                className="w-12 h-14 text-center text-2xl font-bold bg-[#0a0a0a] border border-gray-800 rounded-xl text-white focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]/50 transition-colors"
              />
            ))}
          </div>

          <button
            onClick={handleVerify}
            disabled={isLoading || code.some((d) => d === "")}
            className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all disabled:opacity-50"
          >
            {isLoading ? "Loading..." : "Verifikasi"}
          </button>

          <div className="text-center mt-6">
            {timeLeft > 0 ? (
              <p className="text-sm text-gray-500">
                Kirim ulang dalam <span className="text-[#d4af37] font-medium">{timeLeft}s</span>
              </p>
            ) : (
              <button onClick={handleResend} className="text-sm text-[#d4af37] hover:underline font-medium">
                Kirim ulang kode
              </button>
            )}
          </div>

          <p className="text-center text-sm text-gray-600 mt-6">
            <Link to={ROUTES.LOGIN} className="text-[#d4af37] hover:underline">
              ← Kembali ke Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
