import { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface ComingSoonProps {
  title?: string;
  description?: string;
  onClose: () => void;
}

export function ComingSoon({ title = "Segera Hadir", description = "Fitur ini sedang dalam pengembangan. Kami akan mengabari kamu saat sudah siap!", onClose }: ComingSoonProps) {
  const [visible, setVisible] = useState(true);

  const handleClose = () => {
    setVisible(false);
    onClose();
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl border border-[#d4af37]/20 bg-[#111] p-8 shadow-2xl shadow-black/50">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 text-gray-500 hover:text-white transition-colors"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#b8960c]/10 flex items-center justify-center">
            <span className="text-4xl">🚀</span>
          </div>
        </div>

        {/* Content */}
        <h3 className="text-2xl font-bold text-white text-center mb-2">{title}</h3>
        <p className="text-gray-400 text-center mb-6">{description}</p>

        {/* Progress bar */}
        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden mb-4">
          <div className="h-full w-2/5 bg-gradient-to-r from-[#d4af37] to-[#b8960c] rounded-full" />
        </div>
        <p className="text-center text-xs text-gray-600 mb-6">Sedang dalam pengembangan</p>

        {/* Email notification signup */}
        <div className="space-y-3">
          <input
            type="email"
            placeholder="Masukkan email untuk notifikasi"
            className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]/50 text-white placeholder-gray-600 transition-colors"
          />
          <button
            onClick={handleClose}
            className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all"
          >
            Beri Saya Notifikasi
          </button>
        </div>
      </div>
    </div>
  );
}
