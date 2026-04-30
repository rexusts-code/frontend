import React from "react";
import { Button } from '../ui/Tombol';

interface PrintInvoiceProps {
  idInvoice: string;
  tanggal: Date;
  item: { nama: string; jumlah: number; harga: number }[];
  total: number;
  padaCetak: () => void;
  padaTutup: () => void;
}

export const PrintInvoice: React.FC<PrintInvoiceProps> = ({
  idInvoice,
  tanggal,
  item,
  total,
  padaCetak,
  padaTutup,
}) => {
  return (
    <div className="bg-white p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">INVOICE</h1>
        <p className="text-gray-500">#{idInvoice}</p>
        <p className="text-sm text-gray-500">
          {tanggal.toLocaleDateString("id-ID", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Items */}
      <table className="w-full mb-8">
        <thead>
          <tr className="border-b-2">
            <th className="text-left py-2">Deskripsi</th>
            <th className="text-center">Jml</th>
            <th className="text-right">Harga</th>
            <th className="text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {item.map((i, idx) => (
            <tr key={idx} className="border-b">
              <td className="py-3">{i.nama}</td>
              <td className="text-center">{i.jumlah}</td>
              <td className="text-right">Rp{i.harga.toLocaleString()}</td>
              <td className="text-right font-medium">
                Rp{(i.harga * i.jumlah).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total */}
      <div className="text-right mb-8">
        <p className="text-2xl font-bold">Total: Rp{total.toLocaleString()}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-2 justify-center no-print">
        <Button
          type="button"
          varian="primer"
          onClick={padaCetak}
          anak="Cetak Sekarang"
        />
        <Button
          type="button"
          varian="sekunder"
          onClick={padaTutup}
          anak="Tutup"
        />
      </div>

      {/* Print only */}
      <div className="hidden print:block mt-8 text-center text-sm text-gray-500">
        <p>Terima kasih atas kepercayaan Anda.</p>
      </div>
    </div>
  );
};
