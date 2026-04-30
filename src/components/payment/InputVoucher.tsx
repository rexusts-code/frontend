import React, { useState } from "react";
import { Input } from '../ui/Input';
import { Button } from '../ui/Tombol';
import { Alert } from '../ui/Peringatan';

interface VoucherInputProps {
  padaTerapkan: (kode: string) => void;
  muat?: boolean;
  error?: string;
  sukses?: string;
  className?: string;
}

export const VoucherInput: React.FC<VoucherInputProps> = ({
  padaTerapkan,
  muat = false,
  error,
  sukses,
  className = "",
}) => {
  const [kode, setKode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    padaTerapkan(kode);
  };

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          placeholder="Masukkan kode voucher"
          value={kode}
          onChange={(e) => setKode(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" muat={muat} anak="Terapkan" disabled={!kode} />
      </form>

      {error && <Alert varian="kesalahan" anak={error} className="mt-2" />}

      {sukses && <Alert varian="sukses" anak={sukses} className="mt-2" />}
    </div>
  );
};
