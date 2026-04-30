import React from 'react'

interface TautanFooter {
  label: string
  href: string
}

interface KolomFooter {
  judul: string
  tautan: TautanFooter[]
}

interface FooterProps {
  kolom: KolomFooter[]
  hakCipta?: string
  tautanSosial?: TautanFooter[]
  className?: string
}

export const Footer: React.FC<FooterProps> = ({
  kolom,
  hakCipta = `© ${new Date().getFullYear()} Perusahaan Anda. Hak cipta dilindungi.`,
  tautanSosial,
  className = '',
}) => {
  return (
    <footer className={`bg-gray-900 text-white ${className}`}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Kolom Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {kolom.map((kol) => (
            <div key={kol.judul}>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
                {kol.judul}
              </h3>
              <ul className="space-y-3">
                {kol.tautan.map((tautan) => (
                  <li key={tautan.href}>
                    <a
                      href={tautan.href}
                      className="text-gray-300 hover:text-white text-sm"
                    >
                      {tautan.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Garis Pemisah */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Hak Cipta */}
            <p className="text-sm text-gray-400">{hakCipta}</p>

            {/* Sosial Media */}
            {tautanSosial && (
              <div className="flex gap-6">
                {tautanSosial.map((sosial) => (
                  <a
                    key={sosial.href}
                    href={sosial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white"
                  >
                    {sosial.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
