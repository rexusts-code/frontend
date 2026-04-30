import { UserLayout } from '../../components/layout/TataLetakPengguna'
import { ROUTES } from '../../constants/indeks'
import { QuestionMarkCircleIcon, PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'
import { useAuth, useSettings } from '../../hooks/indeks'


// FAQs are now fetched from settings

export function Help() {
  const { user } = useAuth()
  const { settings } = useSettings()
  const slug = user?.slug || 'default'
  const activePath = ROUTES.USER_HELP.replace(':slug', slug)
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <UserLayout activePath={activePath}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Bantuan</h1>
        <p className="text-gray-500 mb-8">FAQ & kontak customer support</p>

        {/* FAQ */}
        <div className="space-y-3 mb-8">
          {(settings.faqs || []).map((faq: any, i: number) => (
            <div key={i} className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden">
              <button onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left">
                <span className="font-medium text-white">{faq.q}</span>
                <span className="text-[#d4af37] ml-4">{openIdx === i ? '−' : '+'}</span>
              </button>
              {openIdx === i && (
                <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-gray-800 pt-4">{faq.a}</div>
              )}
            </div>
          ))}
          {(!settings.faqs || settings.faqs.length === 0) && (
            <p className="text-center py-10 text-gray-500 italic">Belum ada FAQ tersedia</p>
          )}
        </div>

        {/* Contact */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><QuestionMarkCircleIcon className="w-5 h-5 text-[#d4af37]" /> Hubungi Kami</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3"><PhoneIcon className="w-5 h-5 text-[#d4af37]" /><span className="text-gray-400">{settings.shop_phone || '+62 812 3456 7890'}</span></div>
            <div className="flex items-center gap-3"><EnvelopeIcon className="w-5 h-5 text-[#d4af37]" /><span className="text-gray-400">{settings.shop_email || 'info@thebarber.com'}</span></div>
            <div className="flex items-center gap-3"><MapPinIcon className="w-5 h-5 text-[#d4af37]" /><span className="text-gray-400">{settings.shop_address || 'Jl. Raya Utama No. 123, Jakarta'}</span></div>
          </div>
        </div>
      </div>
    </UserLayout>
  )
}
