import React from "react";
import { Card } from '../ui/Kartu';
import { Button } from '../ui/Tombol';

interface PaymentStatusProps {
  status: "berhasil" | "gagal" | "menunggu";
  judul?: string;
  pesan?: string;
  jumlah?: number;
  padaKembali?: () => void;
  padaUlangi?: () => void;
  padaDownload?: () => void;
  className?: string;
}

const configStatus = {
  berhasil: {
    ikon: "✓",
    warna: "text-green-600",
    bg: "bg-green-50",
    label: "Pembayaran Berhasil",
  },
  gagal: {
    ikon: "✕",
    warna: "text-red-600",
    bg: "bg-red-50",
    label: "Pembayaran Gagal",
  },
  menunggu: {
    ikon: "⏳",
    warna: "text-yellow-600",
    bg: "bg-yellow-50",
    label: "Menunggu Pembayaran",
  },
};

export const PaymentStatus: React.FC<PaymentStatusProps> = ({
  status,
  judul,
  pesan,
  jumlah,
  padaKembali,
  padaUlangi,
  padaDownload,
  className = "",
}) => {
  const config = configStatus[status];

  return (
    <Card className={`text-center ${className}`}>
      <div
        className={`${config.bg} ${config.warna} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl`}
      >
        {config.ikon}
      </div>

      <h2 className="text-xl font-bold mb-2">{judul || config.label}</h2>

      {pesan && <p className="text-gray-600 mb-4">{pesan}</p>}

      {jumlah && (
        <p className="text-2xl font-bold text-gray-900 mb-6">
          Rp{jumlah.toLocaleString("id-ID")}
        </p>
      )}

      <div className="flex gap-2 justify-center">
        {padaKembali && (
          <Button
            type="button"
            varian="sekunder"
            onClick={padaKembali}
            anak="Kembali"
          />
        )}
        {padaUlangi && status === "gagal" && (
          <Button
            type="button"
            varian="primer"
            onClick={padaUlangi}
            anak="Coba Lagi"
          />
        )}
        {padaDownload && status === "berhasil" && (
          <Button
            type="button"
            varian="primer"
            onClick={padaDownload}
            anak="Download Invoice"
          />
        )}
      </div>
    </Card>
  );
};
