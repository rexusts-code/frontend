import React from "react";
import { Card } from '../ui/Kartu';
import { Button } from '../ui/Tombol';

interface InvoiceProps {
  idInvoice: string;
  tanggal: Date;
  dari: { nama: string; alamat?: string };
  kepada: { nama: string; email?: string };
  item: { nama: string; jumlah: number; harga: number }[];
  subtotal: number;
  diskon?: number;
  pajak?: number;
  total: number;
  status?: "lunas" | "belum";
  padaCetak?: () => void;
  padaDownload?: () => void;
  className?: string;
}

export const Invoice: React.FC<InvoiceProps> = ({
  idInvoice,
  tanggal,
  dari,
  kepada,
  item,
  subtotal,
  diskon = 0,
  pajak = 0,
  total,
  status = "lunas",
  padaCetak,
  padaDownload,
  className = "",
}) => {
  return (
    <Card className={className}>
      {/* Header */}
      <div className="flex justify-between items-start mb-6 pb-6 border-b">
        <div>
          <h2 className="text-2xl font-bold">INVOICE</h2>
          <p className="text-sm text-gray-500">#{idInvoice}</p>
        </div>
        <div className="text-right">
          <p className="font-semibold">{dari.nama}</p>
          {dari.alamat && (
            <p className="text-sm text-gray-500">{dari.alamat}</p>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-sm text-gray-500">Ditagih Kepada:</p>
          <p className="font-medium">{kepada.nama}</p>
          {kepada.email && (
            <p className="text-sm text-gray-500">{kepada.email}</p>
          )}
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Tanggal:</p>
          <p className="font-medium">
            {tanggal.toLocaleDateString("id-ID", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <p className="text-sm text-gray-500 mt-2">Status:</p>
          <p
            className={`font-medium ${status === "lunas" ? "text-green-600" : "text-yellow-600"}`}
          >
            {status === "lunas" ? "Lunas" : "Belum Lunas"}
          </p>
        </div>
      </div>

      {/* Item Table */}
      <table className="w-full mb-6">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left py-2 px-3 text-sm font-medium text-gray-500">
              Deskripsi
            </th>
            <th className="text-center py-2 px-3 text-sm font-medium text-gray-500">
              Jumlah
            </th>
            <th className="text-right py-2 px-3 text-sm font-medium text-gray-500">
              Harga
            </th>
            <th className="text-right py-2 px-3 text-sm font-medium text-gray-500">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {item.map((i, idx) => (
            <tr key={idx} className="border-t">
              <td className="py-3 px-3 text-sm">{i.nama}</td>
              <td className="py-3 px-3 text-sm text-center">{i.jumlah}</td>
              <td className="py-3 px-3 text-sm text-right">
                Rp{i.harga.toLocaleString("id-ID")}
              </td>
              <td className="py-3 px-3 text-sm text-right font-medium">
                Rp{(i.harga * i.jumlah).toLocaleString("id-ID")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total */}
      <div className="border-t pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span>Rp{subtotal.toLocaleString("id-ID")}</span>
        </div>
        {diskon > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Diskon</span>
            <span>-Rp{diskon.toLocaleString("id-ID")}</span>
          </div>
        )}
        {pajak > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Pajak</span>
            <span>Rp{pajak.toLocaleString("id-ID")}</span>
          </div>
        )}
        <div className="flex justify-between text-lg font-bold border-t pt-2">
          <span>Total</span>
          <span>Rp{total.toLocaleString("id-ID")}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-6 pt-6 border-t">
        {padaCetak && (
          <Button
            type="button"
            varian="sekunder"
            onClick={padaCetak}
            anak="Cetak"
            className="flex-1"
          />
        )}
        {padaDownload && (
          <Button
            type="button"
            varian="primer"
            onClick={padaDownload}
            anak="Download PDF"
            className="flex-1"
          />
        )}
      </div>
    </Card>
  );
};
