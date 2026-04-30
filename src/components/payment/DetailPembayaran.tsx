import React from "react";
import { Card } from '../ui/Kartu';
import { Badge } from '../ui/Lencana';

interface Pembayaran {
  id: string;
  jumlah: number;
  tanggal: Date;
  metode: string;
  status: "berhasil" | "gagal" | "menunggu";
  keterangan?: string;
  nomorPesanan?: string;
  waktuKadaluarsa?: Date;
}

interface PaymentDetailProps {
  pembayaran: Pembayaran;
  padaTutup?: () => void;
  className?: string;
}

const statusVarian: Record<string, "sukses" | "kesalahan" | "peringatan"> = {
  berhasil: "sukses",
  gagal: "kesalahan",
  menunggu: "peringatan",
};

export const PaymentDetail: React.FC<PaymentDetailProps> = ({
  pembayaran,
  padaTutup,
  className = "",
}) => {
  return (
    <Card className={className} judul="Detail Pembayaran">
      <div className="space-y-4">
        {/* Status */}
        <div className="flex justify-center">
          <Badge
            varian={statusVarian[pembayaran.status]}
            anak={pembayaran.status.toUpperCase()}
            ukuran="besar"
          />
        </div>

        {/* Jumlah */}
        <div className="text-center py-4 border-y">
          <p className="text-sm text-gray-500">Jumlah Dibayar</p>
          <p className="text-3xl font-bold text-gray-900">
            Rp{pembayaran.jumlah.toLocaleString("id-ID")}
          </p>
        </div>

        {/* Detail */}
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">ID Pembayaran</span>
            <span className="font-medium">{pembayaran.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Nomor Pesanan</span>
            <span className="font-medium">
              {pembayaran.nomorPesanan || "-"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Tanggal</span>
            <span>
              {pembayaran.tanggal.toLocaleDateString("id-ID", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Metode</span>
            <span>{pembayaran.metode}</span>
          </div>
          {pembayaran.waktuKadaluarsa && (
            <div className="flex justify-between">
              <span className="text-gray-500">Kadaluarsa</span>
              <span className="text-red-600">
                {pembayaran.waktuKadaluarsa.toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          )}
          {pembayaran.keterangan && (
            <div className="bg-gray-50 p-3 rounded">
              <p className="text-gray-600">{pembayaran.keterangan}</p>
            </div>
          )}
        </div>

        {padaTutup && (
          <button
            onClick={padaTutup}
            className="w-full py-2 text-sm text-gray-500 hover:text-gray-700"
          >
            Tutup
          </button>
        )}
      </div>
    </Card>
  );
};
