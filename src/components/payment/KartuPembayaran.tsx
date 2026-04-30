import React from "react";
import { Card } from '../ui/Kartu';
import { Badge } from '../ui/Lencana';
import { Button } from '../ui/Tombol';

interface Pembayaran {
  id: string;
  jumlah: number;
  tanggal: Date;
  metode: string;
  status: "berhasil" | "gagal" | "menunggu";
  keterangan?: string;
}

interface PaymentCardProps {
  pembayaran: Pembayaran;
  padaDetail?: () => void;
  padaUlangi?: () => void;
  className?: string;
}

const statusLabel: Record<string, string> = {
  berhasil: "Berhasil",
  gagal: "Gagal",
  menunggu: "Menunggu",
};

const statusVarian: Record<string, "sukses" | "kesalahan" | "peringatan"> = {
  berhasil: "sukses",
  gagal: "kesalahan",
  menunggu: "peringatan",
};

export const PaymentCard: React.FC<PaymentCardProps> = ({
  pembayaran,
  padaDetail,
  padaUlangi,
  className = "",
}) => {
  return (
    <Card className={className}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-sm text-gray-500">{pembayaran.id}</p>
          <p className="text-lg font-semibold">
            Rp{pembayaran.jumlah.toLocaleString("id-ID")}
          </p>
        </div>
        <Badge
          varian={statusVarian[pembayaran.status]}
          anak={statusLabel[pembayaran.status]}
        />
      </div>

      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Tanggal</span>
          <span>
            {pembayaran.tanggal.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Metode</span>
          <span>{pembayaran.metode}</span>
        </div>
        {pembayaran.keterangan && (
          <p className="text-xs text-gray-400 mt-2">{pembayaran.keterangan}</p>
        )}
      </div>

      <div className="flex gap-2 mt-4 pt-4 border-t">
        {padaDetail && (
          <Button
            type="button"
            varian="sekunder"
            ukuran="kecil"
            onClick={padaDetail}
            anak="Detail"
            className="flex-1"
          />
        )}
        {padaUlangi && pembayaran.status === "gagal" && (
          <Button
            type="button"
            varian="primer"
            ukuran="kecil"
            onClick={padaUlangi}
            anak="Ulangi"
            className="flex-1"
          />
        )}
      </div>
    </Card>
  );
};
