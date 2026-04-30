import React, { useState } from "react";
import { Input } from '../ui/Input';
import { Button } from '../ui/Tombol';
import { PemilihDropdown } from '../ui/Dropdown';
import { Checkbox } from '../ui/KotakCentang';

interface MetodePembayaran {
  id: string;
  nama: string;
  ikon?: React.ReactNode;
  biaya?: number;
}

interface FormPembayaranProps {
  total: number;
  metode: MetodePembayaran[];
  padaBayar: (data: DataPembayaran) => void;
  muat?: boolean;
  error?: string;
  className?: string;
}

interface DataPembayaran {
  metodeId: string;
  simpanMetode: boolean;
  catatan?: string;
}

export const PaymentForm: React.FC<FormPembayaranProps> = ({
  total,
  metode,
  padaBayar,
  muat = false,
  error,
  className = "",
}) => {
  const [metodeId, setMetodeId] = useState("");
  const [simpanMetode, setSimpanMetode] = useState(false);
  const [catatan, setCatatan] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    padaBayar({ metodeId, simpanMetode, catatan });
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      {/* Total */}
      <div className="bg-gray-50 p-4 rounded-lg text-center">
        <p className="text-sm text-gray-500">Total Pembayaran</p>
        <p className="text-3xl font-bold text-blue-600">
          Rp{total.toLocaleString("id-ID")}
        </p>
      </div>

      {/* Pilih Metode */}
      <PemilihDropdown
        label="Metode Pembayaran"
        pilihan={metode.map((m) => ({
          nilai: m.id,
          label: m.nama + (m.biaya ? ` (Biaya: Rp${m.biaya})` : ""),
        }))}
        nilai={
          metodeId
            ? {
                nilai: metodeId,
                label: metode.find((m) => m.id === metodeId)?.nama || "",
              }
            : null
        }
        padaUbah={(item) => setMetodeId(item.nilai as string)}
        tempatPegang="Pilih metode"
      />

      {/* Catatan */}
      <Input
        label="Catatan (opsional)"
        placeholder="Tambahkan catatan"
        value={catatan}
        onChange={(e) => setCatatan(e.target.value)}
      />

      {/* Simpan Metode */}
      <Checkbox
        label="Simpan metode untuk pembayaran berikutnya"
        diperiksa={simpanMetode}
        padaUbah={setSimpanMetode}
      />

      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </div>
      )}

      <Button
        type="submit"
        muat={muat}
        anak="Bayar Sekarang"
        className="w-full"
      />
    </form>
  );
};
