import React from "react";
import { Card } from '../ui/Kartu';
import { Button } from '../ui/Tombol';
import { Badge } from '../ui/Lencana';

interface Penumpang {
  id: string;
  nama: string;
  foto?: string;
  spesialisasi?: string;
  rating?: number;
  tersedia?: boolean;
}

interface BarberCardProps {
  penjaga: Penumpang;
  terpilih?: boolean;
  padaPilih: (penjaga: Penumpang) => void;
  className?: string;
}

export const BarberCard: React.FC<BarberCardProps> = ({
  penjaga,
  terpilih = false,
  padaPilih,
  className = "",
}) => {
  return (
    <Card
      className={`${className} cursor-pointer transition-all hover:shadow-lg ${terpilih ? "ring-2 ring-blue-500" : ""}`}
      onClick={() => padaPilih(penjaga)}
      anak={
        <>
          <div className="flex items-center gap-4">
            {penjaga.foto ? (
              <img
                src={penjaga.foto}
                alt={penjaga.nama}
                className="w-20 h-20 rounded-full object-cover"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-2xl">
                👤
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg">{penjaga.nama}</h3>
                {!penjaga.tersedia && (
                  <Badge varian="kesalahan" ukuran="kecil" anak="Sibuk" />
                )}
              </div>
              {penjaga.spesialisasi && (
                <p className="text-sm text-gray-600 mb-2">{penjaga.spesialisasi}</p>
              )}
              {penjaga.rating && (
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm font-medium">{penjaga.rating}</span>
                </div>
              )}
            </div>
          </div>
          <Button
            type="button"
            varian={terpilih ? "primer" : "sekunder"}
            anak={terpilih ? "Terpilih" : "Pilih Penjaga"}
            className="w-full mt-4"
            disabled={!penjaga.tersedia}
          />
        </>
      }
    />
  );
};
