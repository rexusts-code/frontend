import { AdminLayout } from '../../components/layout/TataLetakAdmin'
import { useState, useEffect, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { useSettings } from '../../hooks/indeks'
import { truncateData } from '../../api/pemeliharaan'
import { EyeIcon, XMarkIcon, TrashIcon, CogIcon, BellIcon, CreditCardIcon, ArrowDownTrayIcon, ArrowUpTrayIcon } from '../../icons/indeks'
import { storage } from '../../lib/firebase'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import toast from 'react-hot-toast'
import { client } from '../../api/klien'
import { getFileUrl } from '../../utils/format'

const tabs = [
  { id: 'general', label: 'Umum', icon: <CogIcon className="w-4 h-4" /> },
  { id: 'payment', label: 'Pembayaran', icon: <CreditCardIcon className="w-4 h-4" /> },
  { id: 'notif', label: 'Notifikasi', icon: <BellIcon className="w-4 h-4" /> },
  { id: 'landing', label: 'Landing Page', icon: <CogIcon className="w-4 h-4" /> },
  { id: 'system', label: 'Sistem', icon: <CogIcon className="w-4 h-4" /> },
  { id: 'backup', label: 'Backup', icon: <ArrowDownTrayIcon className="w-4 h-4" /> },
  // { id: 'reset', label: 'Reset Data', icon: <TrashIcon className="w-4 h-4" /> },
]

interface SettingItem {
  key: string;
  value: string | boolean | number;
}

export default function AdminSettings() {
  const location = useLocation()
  const { fetchSettings: fetchGlobalSettings } = useSettings()
  const [activeTab, setActiveTab] = useState('general')

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const tab = params.get('tab')
    if (tab && tabs.find(t => t.id === tab)) {
      setActiveTab(tab)
    }
  }, [location.search])

  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  // General
  const [shopName, setShopName] = useState('')
  const [shopTagline, setShopTagline] = useState('')
  const [shopDescription, setShopDescription] = useState('')
  const [shopSince, setShopSince] = useState('')
  const [shopAddress, setShopAddress] = useState('')
  const [shopPhone, setShopPhone] = useState('')
  const [shopEmail, setShopEmail] = useState('')
  const [openTime, setOpenTime] = useState('')
  const [closeTime, setCloseTime] = useState('')

  // Social
  const [socialInstagram, setSocialInstagram] = useState('')
  const [socialFacebook, setSocialFacebook] = useState('')
  const [socialTwitter, setSocialTwitter] = useState('')
  const [socialTikTok, setSocialTikTok] = useState('')

  // Payment
  const [midtransKey, setMidtransKey] = useState('')
  const [xenditKey, setXenditKey] = useState('')
  const [qrisEnabled, setQrisEnabled] = useState(true)
  const [cashEnabled, setCashEnabled] = useState(true)
  const [banks, setBanks] = useState<{ bank: string, name: string, number: string }[]>([])
  const [wallets, setWallets] = useState<{ provider: string, name: string, number: string }[]>([])
  const [qrisPath, setQrisPath] = useState('')
  const [qrisFile, setQrisFile] = useState<File | null>(null)

  // Map
  const [mapUrl, setMapUrl] = useState('')

  // Notif
  const [notifBooking, setNotifBooking] = useState(true)
  const [notifPayment, setNotifPayment] = useState(true)

  // Landing
  const [heroPath, setHeroPath] = useState('')
  const [heroFile, setHeroFile] = useState<File | null>(null)
  const [servicesPath, setServicesPath] = useState('')
  const [barbersPath, setBarbersPath] = useState('')
  const [promoPath, setPromoPath] = useState('')
  const [contactPath, setContactPath] = useState('')
  const [aboutPath, setAboutPath] = useState('')
  const [authPath, setAuthPath] = useState('')
  const [servicesFile, setServicesFile] = useState<File | null>(null)
  const [barbersFile, setBarbersFile] = useState<File | null>(null)
  const [promoFile, setPromoFile] = useState<File | null>(null)
  const [contactFile, setContactFile] = useState<File | null>(null)
  const [aboutFile, setAboutFile] = useState<File | null>(null)
  const [authFile, setAuthFile] = useState<File | null>(null)
  const [faqs, setFaqs] = useState<{ q: string, a: string }[]>([])
  const [shopValues, setShopValues] = useState<{ label: string, desc: string }[]>([])

  // Booking & Payment Advanced
  const [maxFutureDays, setMaxFutureDays] = useState(30)
  const [minBookingHours, setMinBookingHours] = useState(2)
  const [cancellationHours, setCancellationHours] = useState(24)
  const [paymentExpiryMinutes, setPaymentExpiryMinutes] = useState(15)

  // Locale & API
  const [currency, setCurrency] = useState('IDR')
  const [language, setLanguage] = useState('id')
  const [dateFormat, setDateFormat] = useState('DD MMMM YYYY')
  const [timeFormat, setTimeFormat] = useState('HH:mm')
  const [apiTimeout, setApiTimeout] = useState(30000)

  // Backup
  const [backingUp, setBackingUp] = useState(false)

  const fetchSettings = useCallback(async () => {
    try {
      const r = await client.get('/admin/settings')
      const settings = r.data.data ?? r.data
      const map = (settings as SettingItem[]).reduce((acc: Record<string, string | boolean | number>, s) => { acc[s.key] = s.value; return acc }, {})
      setShopName(String(map.shop_name ?? ''))
      setShopTagline(String(map.shop_tagline ?? ''))
      setShopDescription(String(map.shop_description ?? ''))
      setShopSince(String(map.shop_since ?? ''))
      setShopAddress(String(map.shop_address ?? ''))
      setShopPhone(String(map.shop_phone ?? ''))
      setShopEmail(String(map.shop_email ?? ''))
      setOpenTime(String(map.open_time ?? ''))
      setCloseTime(String(map.close_time ?? ''))
      setSocialInstagram(String(map.social_instagram ?? ''))
      setSocialFacebook(String(map.social_facebook ?? ''))
      setSocialTwitter(String(map.social_twitter ?? ''))
      setSocialTikTok(String(map.social_tiktok ?? ''))
      setMidtransKey(String(map.midtrans_key ?? ''))
      setXenditKey(String(map.xendit_key ?? ''))
      setQrisEnabled(map.qris_enabled === '1' || map.qris_enabled === true)
      setCashEnabled(map.cash_enabled === '1' || map.cash_enabled === true)
      setNotifBooking(map.notif_booking === '1' || map.notif_booking === true)
      setNotifPayment(map.notif_payment === '1' || map.notif_payment === true)

      const bData = map.manual_banks;
      setBanks(Array.isArray(bData) ? bData : (typeof bData === 'string' ? JSON.parse(bData) : []));

      const wData = map.manual_wallets;
      setWallets(Array.isArray(wData) ? wData : (typeof wData === 'string' ? JSON.parse(wData) : []));

      setQrisPath(String(map.qris_image ?? ''))
      setMapUrl(String(map.map_url ?? ''))
      setHeroPath(String(map.hero_image ?? ''))
      setServicesPath(String(map.services_bg ?? ''))
      setBarbersPath(String(map.barbers_bg ?? ''))
      setPromoPath(String(map.promo_bg ?? ''))
      setContactPath(String(map.contact_bg ?? ''))
      setAboutPath(String(map.about_bg ?? ''))
      setAuthPath(String(map.auth_bg ?? ''))

      const fData = map.faqs
      setFaqs(Array.isArray(fData) ? fData : (typeof fData === 'string' ? JSON.parse(fData) : []))

      const vData = map.shop_values
      setShopValues(Array.isArray(vData) ? vData : (typeof vData === 'string' ? JSON.parse(vData) : []))

      setMaxFutureDays(Number(map.max_future_days ?? 30))
      setMinBookingHours(Number(map.min_booking_hours ?? 2))
      setCancellationHours(Number(map.cancellation_hours ?? 24))
      setPaymentExpiryMinutes(Number(map.payment_expiry_minutes ?? 15))

      setCurrency(String(map.currency ?? 'IDR'))
      setLanguage(String(map.language ?? 'id'))
      setDateFormat(String(map.date_format ?? 'DD MMMM YYYY'))
      setTimeFormat(String(map.time_format ?? 'HH:mm'))
      setApiTimeout(Number(map.api_timeout ?? 30000))
    } catch { toast.error('Gagal memuat pengaturan') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchSettings()
  }, [fetchSettings])

  const saveSetting = async (key: string, value: unknown, type = 'string') => {
    if (value instanceof File) {
      // 1. Upload to Firebase Storage
      const storageRef = ref(storage, `settings/${key}_${Date.now()}_${value.name}`)
      const snapshot = await uploadBytes(storageRef, value)
      const downloadURL = await getDownloadURL(snapshot.ref)

      // 2. Save URL to our backend
      await client.put(`/admin/settings/${key}`, { value: downloadURL, type: 'string' })
    } else {
      await client.put(`/admin/settings/${key}`, { value, type })
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const settingsToSave: { key: string; value: unknown; type: string }[] = []

      if (activeTab === 'general') {
        settingsToSave.push({ key: 'shop_name', value: shopName, type: 'string' })
        settingsToSave.push({ key: 'shop_tagline', value: shopTagline, type: 'string' })
        settingsToSave.push({ key: 'shop_description', value: shopDescription, type: 'string' })
        settingsToSave.push({ key: 'shop_since', value: shopSince, type: 'string' })
        settingsToSave.push({ key: 'shop_address', value: shopAddress, type: 'string' })
        settingsToSave.push({ key: 'shop_phone', value: shopPhone, type: 'string' })
        settingsToSave.push({ key: 'shop_email', value: shopEmail, type: 'string' })
        settingsToSave.push({ key: 'open_time', value: openTime, type: 'string' })
        settingsToSave.push({ key: 'close_time', value: closeTime, type: 'string' })
        settingsToSave.push({ key: 'map_url', value: mapUrl, type: 'string' })
        settingsToSave.push({ key: 'social_instagram', value: socialInstagram, type: 'string' })
        settingsToSave.push({ key: 'social_facebook', value: socialFacebook, type: 'string' })
        settingsToSave.push({ key: 'social_twitter', value: socialTwitter, type: 'string' })
        settingsToSave.push({ key: 'social_tiktok', value: socialTikTok, type: 'string' })
      } else if (activeTab === 'payment') {
        settingsToSave.push({ key: 'midtrans_key', value: midtransKey, type: 'string' })
        settingsToSave.push({ key: 'xendit_key', value: xenditKey, type: 'string' })
        settingsToSave.push({ key: 'qris_enabled', value: qrisEnabled, type: 'boolean' })
        settingsToSave.push({ key: 'cash_enabled', value: cashEnabled, type: 'boolean' })
        settingsToSave.push({ key: 'manual_banks', value: banks, type: 'json' })
        settingsToSave.push({ key: 'manual_wallets', value: wallets, type: 'json' })

        if (qrisFile) {
          await saveSetting('qris_image', qrisFile)
        }
      } else if (activeTab === 'notif') {
        settingsToSave.push({ key: 'notif_booking', value: notifBooking, type: 'boolean' })
        settingsToSave.push({ key: 'notif_payment', value: notifPayment, type: 'boolean' })
      } else if (activeTab === 'landing') {
        settingsToSave.push({ key: 'faqs', value: faqs, type: 'json' })
        settingsToSave.push({ key: 'shop_values', value: shopValues, type: 'json' })
        if (heroFile) {
          await saveSetting('hero_image', heroFile)
        }
        if (servicesFile) await saveSetting('services_bg', servicesFile)
        if (barbersFile) await saveSetting('barbers_bg', barbersFile)
        if (promoFile) await saveSetting('promo_bg', promoFile)
        if (contactFile) await saveSetting('contact_bg', contactFile)
        if (aboutFile) await saveSetting('about_bg', aboutFile)
        if (authFile) await saveSetting('auth_bg', authFile)

        settingsToSave.push({ key: 'max_future_days', value: maxFutureDays, type: 'number' })
        settingsToSave.push({ key: 'min_booking_hours', value: minBookingHours, type: 'number' })
        settingsToSave.push({ key: 'cancellation_hours', value: cancellationHours, type: 'number' })
        settingsToSave.push({ key: 'payment_expiry_minutes', value: paymentExpiryMinutes, type: 'number' })

        settingsToSave.push({ key: 'currency', value: currency, type: 'string' })
        settingsToSave.push({ key: 'language', value: language, type: 'string' })
        settingsToSave.push({ key: 'date_format', value: dateFormat, type: 'string' })
        settingsToSave.push({ key: 'time_format', value: timeFormat, type: 'string' })
        settingsToSave.push({ key: 'api_timeout', value: apiTimeout, type: 'number' })
      }

      // File Size Validation (Max 5MB per file)
      const MAX_FILE_SIZE = 5 * 1024 * 1024;
      const filesToCheck = [
        { name: 'Hero', file: heroFile },
        { name: 'Layanan', file: servicesFile },
        { name: 'Barber', file: barbersFile },
        { name: 'Promo', file: promoFile },
        { name: 'Kontak', file: contactFile },
        { name: 'Tentang', file: aboutFile },
        { name: 'Auth', file: authFile },
        { name: 'QRIS', file: qrisFile },
      ];

      for (const item of filesToCheck) {
        if (item.file && item.file.size > MAX_FILE_SIZE) {
          throw new Error(`File ${item.name} terlalu besar (Maks 5MB)`);
        }
      }

      if (settingsToSave.length > 0) {
        await client.post('/admin/settings/batch', { settings: settingsToSave })
      }

      toast.success('Pengaturan disimpan')
      await fetchSettings() // Refresh local data
      fetchGlobalSettings() // Refresh global store data
    } catch (err: any) {
      console.error(err)
      const msg = err.response?.data?.message || err.message || 'Gagal menyimpan pengaturan'
      toast.error(msg)
    }
    finally { setSaving(false) }
  }

  const handleBackup = async () => {
    setBackingUp(true)
    try {
      const r = await client.post('/admin/backup', {}, { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([r.data]))
      const a = document.createElement('a')
      a.href = url
      a.download = `backup-${new Date().toISOString().split('T')[0]}.sql`
      a.click()
      toast.success('Backup berhasil')
    } catch { toast.error('Backup gagal') }
    finally { setBackingUp(false) }
  }

  if (loading) return <AdminLayout title="Pengaturan" subtitle="Konfigurasi aplikasi"><div className="flex items-center justify-center py-20"><p className="text-gray-500">Memuat...</p></div></AdminLayout>

  return (
    <AdminLayout title="Pengaturan" subtitle="Konfigurasi aplikasi">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="lg:w-64 space-y-1">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 max-w-2xl">
          <form onSubmit={handleSave} className="bg-[#111] border border-gray-800 rounded-2xl p-6 space-y-6">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-white font-bold mb-4">Branding</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Nama Barbershop</label>
                      <input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Tagline</label>
                      <input type="text" value={shopTagline} onChange={(e) => setShopTagline(e.target.value)} placeholder="Professional Haircut & Styling" className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Deskripsi Singkat</label>
                      <textarea value={shopDescription} onChange={(e) => setShopDescription(e.target.value)} rows={2} placeholder="Selamat datang di standar baru perawatan pria..." className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors resize-none" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Tahun Berdiri</label>
                      <input type="text" value={shopSince} onChange={(e) => setShopSince(e.target.value)} placeholder="2024" className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-4">Informasi Kontak</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Alamat</label>
                      <textarea value={shopAddress} onChange={(e) => setShopAddress(e.target.value)} rows={3} className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors resize-none" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Telepon</label>
                        <input type="text" value={shopPhone} onChange={(e) => setShopPhone(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                      </div>
                      <div>
                        <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Email</label>
                        <input type="email" value={shopEmail} onChange={(e) => setShopEmail(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-4">Jam Operasional</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Jam Buka</label>
                      <input type="time" value={openTime} onChange={(e) => setOpenTime(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Jam Tutup</label>
                      <input type="time" value={closeTime} onChange={(e) => setCloseTime(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-4">Media Sosial</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Instagram</label>
                      <input type="text" value={socialInstagram} onChange={(e) => setSocialInstagram(e.target.value)} placeholder="https://instagram.com/..." className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Facebook</label>
                      <input type="text" value={socialFacebook} onChange={(e) => setSocialFacebook(e.target.value)} placeholder="https://facebook.com/..." className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Twitter (X)</label>
                      <input type="text" value={socialTwitter} onChange={(e) => setSocialTwitter(e.target.value)} placeholder="https://twitter.com/..." className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">TikTok</label>
                      <input type="text" value={socialTikTok} onChange={(e) => setSocialTikTok(e.target.value)} placeholder="https://tiktok.com/@..." className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-4">Lokasi</h3>
                  <div>
                    <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Link Google Maps (Iframe SRC)</label>
                    <input type="text" value={mapUrl} onChange={(e) => setMapUrl(e.target.value)} placeholder="https://www.google.com/maps/embed?..." className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                    <p className="text-[10px] text-gray-600 mt-1 ml-1 italic">Gunakan menu <b>Bagikan</b> &gt; <b>Sematkan peta</b> di Google Maps, lalu ambil link di dalam atribut <b>src="..."</b></p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="space-y-4">
                <h3 className="text-white font-bold mb-4">Metode Pembayaran</h3>
                {/* <div>
                  <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Midtrans Server Key</label>
                  <input type="password" value={midtransKey} onChange={(e) => setMidtransKey(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded-xl focus:border-[#d4af37] focus:outline-none text-white transition-colors" />
                </div>
                <div className="flex items-center justify-between p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                  <div><p className="text-white text-sm font-bold">Aktifkan QRIS</p><p className="text-gray-500 text-xs">Bayar menggunakan Midtrans QRIS</p></div>
                  <button type="button" onClick={() => setQrisEnabled(!qrisEnabled)} className={`w-12 h-6 rounded-full transition-colors relative ${qrisEnabled ? 'bg-green-500' : 'bg-gray-700'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${qrisEnabled ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                  <div><p className="text-white text-sm font-bold">Aktifkan Tunai</p><p className="text-gray-500 text-xs">Bayar langsung di tempat</p></div>
                  <button type="button" onClick={() => setCashEnabled(!cashEnabled)} className={`w-12 h-6 rounded-full transition-colors relative ${cashEnabled ? 'bg-green-500' : 'bg-gray-700'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${cashEnabled ? 'right-1' : 'left-1'}`} />
                  </button>
                </div> */}

                <div className="pt-4 space-y-6">
                  <h4 className="text-[#d4af37] text-xs font-bold uppercase tracking-widest">Pembayaran Manual</h4>

                  {/* Bank List */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs uppercase text-gray-500 font-bold ml-1">Daftar Rekening Bank</label>
                      <button type="button" onClick={() => setBanks([...banks, { bank: '', name: '', number: '' }])} className="text-[10px] text-[#d4af37] hover:underline font-bold uppercase tracking-wider">+ Tambah Bank</button>
                    </div>
                    {banks.map((b, i) => (
                      <div key={i} className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 bg-[#0a0a0a] border border-gray-800 rounded-xl relative group">
                        <input type="text" placeholder="Nama Bank (BCA/Mandiri)" value={b.bank} onChange={(e) => { const newBanks = [...banks]; newBanks[i].bank = e.target.value; setBanks(newBanks); }} className="px-3 py-2 bg-black border border-gray-800 rounded-lg text-xs text-white focus:border-[#d4af37] focus:outline-none" />
                        <input type="text" placeholder="Atas Nama" value={b.name} onChange={(e) => { const newBanks = [...banks]; newBanks[i].name = e.target.value; setBanks(newBanks); }} className="px-3 py-2 bg-black border border-gray-800 rounded-lg text-xs text-white focus:border-[#d4af37] focus:outline-none" />
                        <div className="flex gap-2">
                          <input type="text" placeholder="Nomor Rekening" value={b.number} onChange={(e) => { const newBanks = [...banks]; newBanks[i].number = e.target.value; setBanks(newBanks); }} className="flex-1 px-3 py-2 bg-black border border-gray-800 rounded-lg text-xs text-white focus:border-[#d4af37] focus:outline-none" />
                          <button type="button" onClick={() => setBanks(banks.filter((_, idx) => idx !== i))} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </div>
                      </div>
                    ))}
                    {banks.length === 0 && <p className="text-gray-600 text-[10px] text-center py-4 border border-dashed border-gray-800 rounded-xl">Belum ada rekening bank ditambahkan</p>}
                  </div>

                  {/* Wallet List */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs uppercase text-gray-500 font-bold ml-1">Daftar E-Wallet</label>
                      <button type="button" onClick={() => setWallets([...wallets, { provider: '', name: '', number: '' }])} className="text-[10px] text-[#d4af37] hover:underline font-bold uppercase tracking-wider">+ Tambah E-Wallet</button>
                    </div>
                    {wallets.map((w, i) => (
                      <div key={i} className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 bg-[#0a0a0a] border border-gray-800 rounded-xl relative group">
                        <input type="text" placeholder="Provider (OVO/DANA)" value={w.provider} onChange={(e) => { const newW = [...wallets]; newW[i].provider = e.target.value; setWallets(newW); }} className="px-3 py-2 bg-black border border-gray-800 rounded-lg text-xs text-white focus:border-[#d4af37] focus:outline-none" />
                        <input type="text" placeholder="Atas Nama" value={w.name} onChange={(e) => { const newW = [...wallets]; newW[i].name = e.target.value; setWallets(newW); }} className="px-3 py-2 bg-black border border-gray-800 rounded-lg text-xs text-white focus:border-[#d4af37] focus:outline-none" />
                        <div className="flex gap-2">
                          <input type="text" placeholder="Nomor HP" value={w.number} onChange={(e) => { const newW = [...wallets]; newW[i].number = e.target.value; setWallets(newW); }} className="flex-1 px-3 py-2 bg-black border border-gray-800 rounded-lg text-xs text-white focus:border-[#d4af37] focus:outline-none" />
                          <button type="button" onClick={() => setWallets(wallets.filter((_, idx) => idx !== i))} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </div>
                      </div>
                    ))}
                    {wallets.length === 0 && <p className="text-gray-600 text-[10px] text-center py-4 border border-dashed border-gray-800 rounded-xl">Belum ada e-wallet ditambahkan</p>}
                  </div>
                  <div>
                    <label className="block text-xs uppercase text-gray-500 font-bold mb-1 ml-1">Foto QRIS</label>
                    <div className="mt-2 flex items-center gap-4 p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      {qrisPath && !qrisFile && (
                        <img src={getFileUrl(qrisPath)} alt="QRIS" className="w-16 h-16 object-cover rounded-lg border border-gray-800" />
                      )}
                      <div className="flex-1">
                        <input type="file" accept="image/*" onChange={(e) => setQrisFile(e.target.files?.[0] || null)} className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#d4af37]/10 file:text-[#d4af37] hover:file:bg-[#d4af37]/20" />
                        <p className="mt-1 text-[10px] text-gray-600">Format: JPG, PNG. Maks: 2MB</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notif' && (
              <div className="space-y-4">
                <h3 className="text-white font-bold mb-4">Pengaturan Notifikasi</h3>
                <div className="flex items-center justify-between p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                  <div><p className="text-white text-sm font-bold">Notifikasi Booking</p><p className="text-gray-500 text-xs">Kirim email saat ada booking baru</p></div>
                  <button type="button" onClick={() => setNotifBooking(!notifBooking)} className={`w-12 h-6 rounded-full transition-colors relative ${notifBooking ? 'bg-green-500' : 'bg-gray-700'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${notifBooking ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                  <div><p className="text-white text-sm font-bold">Notifikasi Pembayaran</p><p className="text-gray-500 text-xs">Kirim email saat pembayaran diterima</p></div>
                  <button type="button" onClick={() => setNotifPayment(!notifPayment)} className={`w-12 h-6 rounded-full transition-colors relative ${notifPayment ? 'bg-green-500' : 'bg-gray-700'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${notifPayment ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'landing' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-white font-bold mb-4">Hero Section</h3>
                  <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                    <label className="block text-xs uppercase text-gray-500 font-bold mb-2 ml-1">Gambar Latar Utama</label>
                    <div className="flex items-center gap-6">
                      <div className="w-32 h-20 rounded-xl bg-gray-900 border border-gray-800 overflow-hidden">
                        <img src={heroFile ? URL.createObjectURL(heroFile) : getFileUrl(heroPath)} alt="Hero" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <input type="file" accept="image/*" onChange={(e) => setHeroFile(e.target.files?.[0] || null)} className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#d4af37]/10 file:text-[#d4af37] hover:file:bg-[#d4af37]/20" />
                        <p className="mt-2 text-[10px] text-gray-600">Disarankan: Landscape (1920x1080). Maks: 5MB</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Latar Belakang Halaman</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { label: 'Halaman Layanan', key: 'services_bg', state: servicesFile, set: setServicesFile, path: servicesPath },
                      { label: 'Halaman Barber', key: 'barbers_bg', state: barbersFile, set: setBarbersFile, path: barbersPath },
                      { label: 'Halaman Promo', key: 'promo_bg', state: promoFile, set: setPromoFile, path: promoPath },
                      { label: 'Halaman Kontak', key: 'contact_bg', state: contactFile, set: setContactFile, path: contactPath },
                      { label: 'Halaman Tentang', key: 'about_bg', state: aboutFile, set: setAboutFile, path: aboutPath },
                      { label: 'Halaman Login/Auth', key: 'auth_bg', state: authFile, set: setAuthFile, path: authPath },
                    ].map((item) => (
                      <div key={item.key} className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl space-y-4">
                        <label className="block text-[10px] uppercase text-gray-500 font-bold ml-1">{item.label}</label>
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-12 rounded-lg bg-gray-900 border border-gray-800 overflow-hidden flex-shrink-0">
                            {item.state ? (
                              <img src={URL.createObjectURL(item.state)} className="w-full h-full object-cover" />
                            ) : item.path ? (
                              <img src={getFileUrl(item.path)} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-800 text-xs italic">N/A</div>
                            )}
                          </div>
                          <input type="file" onChange={(e) => item.set(e.target.files?.[0] || null)} className="hidden" id={`file-${item.key}`} />
                          <label htmlFor={`file-${item.key}`} className="text-[10px] font-bold text-[#d4af37] cursor-pointer hover:underline uppercase">Ganti</label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold">Daftar FAQ</h3>
                    <button type="button" onClick={() => setFaqs([...faqs, { q: '', a: '' }])} className="text-[10px] text-[#d4af37] font-bold uppercase tracking-widest">+ Tambah FAQ</button>
                  </div>
                  <div className="space-y-3">
                    {faqs.map((f, i) => (
                      <div key={i} className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-2xl relative group">
                        <button type="button" onClick={() => setFaqs(faqs.filter((_, idx) => idx !== i))} className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition-colors">
                          <TrashIcon className="w-4 h-4" />
                        </button>
                        <div className="space-y-3 pr-8">
                          <input type="text" placeholder="Pertanyaan" value={f.q} onChange={(e) => { const newF = [...faqs]; newF[i].q = e.target.value; setFaqs(newF); }} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-sm text-white py-1 transition-colors" />
                          <textarea placeholder="Jawaban" value={f.a} onChange={(e) => { const newF = [...faqs]; newF[i].a = e.target.value; setFaqs(newF); }} rows={2} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-xs text-gray-500 py-1 transition-colors resize-none" />
                        </div>
                      </div>
                    ))}
                    {faqs.length === 0 && <p className="text-gray-600 text-center py-8 text-xs italic border border-dashed border-gray-800 rounded-2xl">Belum ada FAQ ditambahkan</p>}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold">Nilai-Nilai Toko (About Us)</h3>
                    <button type="button" onClick={() => setShopValues([...shopValues, { label: '', desc: '' }])} className="text-[10px] text-[#d4af37] font-bold uppercase tracking-widest">+ Tambah Nilai</button>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {shopValues.map((v, i) => (
                      <div key={i} className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-2xl relative group">
                        <button type="button" onClick={() => setShopValues(shopValues.filter((_, idx) => idx !== i))} className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition-colors">
                          <TrashIcon className="w-4 h-4" />
                        </button>
                        <div className="space-y-3 pr-8">
                          <input type="text" placeholder="Judul Nilai (e.g. Kualitas Premium)" value={v.label} onChange={(e) => { const newV = [...shopValues]; newV[i].label = e.target.value; setShopValues(newV); }} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-sm text-white py-1 transition-colors" />
                          <input type="text" placeholder="Deskripsi Singkat" value={v.desc} onChange={(e) => { const newV = [...shopValues]; newV[i].desc = e.target.value; setShopValues(newV); }} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-xs text-gray-500 py-1 transition-colors" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-800">
                  <h3 className="text-white font-bold mb-4">Aturan Operasional</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Maks. Hari Booking ke Depan</label>
                      <div className="flex items-center gap-3">
                        <input type="number" value={maxFutureDays} onChange={(e) => setMaxFutureDays(Number(e.target.value))} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                        <span className="text-gray-600 text-[10px] font-bold">HARI</span>
                      </div>
                    </div>
                    <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Min. Jam Sebelum Booking</label>
                      <div className="flex items-center gap-3">
                        <input type="number" value={minBookingHours} onChange={(e) => setMinBookingHours(Number(e.target.value))} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                        <span className="text-gray-600 text-[10px] font-bold">JAM</span>
                      </div>
                    </div>
                    <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Batas Waktu Pembayaran</label>
                      <div className="flex items-center gap-3">
                        <input type="number" value={paymentExpiryMinutes} onChange={(e) => setPaymentExpiryMinutes(Number(e.target.value))} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                        <span className="text-gray-600 text-[10px] font-bold">MENIT</span>
                      </div>
                    </div>
                    <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Batas Waktu Pembatalan</label>
                      <div className="flex items-center gap-3">
                        <input type="number" value={cancellationHours} onChange={(e) => setCancellationHours(Number(e.target.value))} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                        <span className="text-gray-600 text-[10px] font-bold">JAM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'system' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-white font-bold mb-4">Lokalisasi & Format</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Mata Uang (Currency)</label>
                      <input type="text" value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                    </div>
                    <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Bahasa (ISO Code)</label>
                      <input type="text" value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                    </div>
                    <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Format Tanggal</label>
                      <input type="text" value={dateFormat} onChange={(e) => setDateFormat(e.target.value)} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                    </div>
                    <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                      <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Format Waktu</label>
                      <input type="text" value={timeFormat} onChange={(e) => setTimeFormat(e.target.value)} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-4">Teknis API</h3>
                  <div className="p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl">
                    <label className="block text-xs uppercase text-gray-500 font-bold mb-2">API Timeout (ms)</label>
                    <input type="number" value={apiTimeout} onChange={(e) => setApiTimeout(Number(e.target.value))} className="w-full bg-transparent border-b border-gray-800 focus:border-[#d4af37] focus:outline-none text-white py-1 transition-colors" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'backup' && (
              <div className="space-y-4">
                <h3 className="text-white font-bold mb-4">Backup Data</h3>
                <p className="text-gray-400 text-sm">Download salinan basis data Anda untuk keamanan. Kami menyarankan untuk melakukan ini secara berkala.</p>
                <button type="button" onClick={handleBackup} disabled={backingUp} className="w-full py-4 border border-gray-800 rounded-xl text-white font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-3">
                  <ArrowDownTrayIcon className="w-5 h-5" /> {backingUp ? 'Proses...' : 'Download Database SQL'}
                </button>
              </div>
            )}

            {activeTab === 'reset' && (
              <div className="space-y-6">
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <h3 className="text-red-500 font-bold mb-1 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    Area Berbahaya
                  </h3>
                  <p className="text-gray-400 text-xs">Tindakan di bawah ini tidak dapat dibatalkan. Harap berhati-hati sebelum menekan tombol.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { type: 'bookings', label: 'Booking & Pembayaran', desc: 'Menghapus seluruh riwayat booking, pembayaran, dan pendapatan.' },
                    { type: 'services', label: 'Daftar Layanan', desc: 'Menghapus semua kategori dan item layanan barbershop.' },
                    { type: 'barbers', label: 'Daftar Barber', desc: 'Menghapus semua data pekerja/barber dari sistem.' },
                    { type: 'vouchers', label: 'Daftar Voucher', desc: 'Menghapus semua kode promo dan diskon.' },
                    { type: 'notifications', label: 'Notifikasi Sistem', desc: 'Menghapus semua riwayat notifikasi admin dan user.' },
                  ].map((item) => (
                    <div key={item.type} className="flex items-center justify-between p-4 bg-[#0a0a0a] border border-gray-800 rounded-xl group hover:border-red-500/30 transition-all">
                      <div>
                        <p className="text-white text-sm font-bold">{item.label}</p>
                        <p className="text-gray-500 text-[10px]">{item.desc}</p>
                      </div>
                      <button type="button"
                        onClick={async () => {
                          if (window.confirm(`Hapus SEMUA data ${item.label}? Tindakan ini permanen!`)) {
                            try {
                              await truncateData(item.type as any)
                              toast.success(`Data ${item.label} berhasil dibersihkan`)
                            } catch { toast.error('Gagal menghapus data') }
                          }
                        }}
                        className="px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-500 hover:text-white rounded-lg border border-red-500/20 transition-all">
                        Hapus
                      </button>
                    </div>
                  ))}

                  <div className="pt-6">
                    <button type="button"
                      onClick={async () => {
                        const input = window.prompt('Ketik "HAPUS SEMUA" untuk mengonfirmasi pembersihan total data operasional:')
                        if (input === 'HAPUS SEMUA') {
                          try {
                            await truncateData('all')
                            toast.success('Seluruh data operasional berhasil dibersihkan')
                          } catch { toast.error('Gagal membersihkan data') }
                        } else if (input !== null) {
                          toast.error('Konfirmasi gagal. Kata kunci salah.')
                        }
                      }}
                      className="w-full py-4 bg-red-600 text-white font-black rounded-xl shadow-xl shadow-red-600/10 hover:bg-red-700 transition-all active:scale-[0.98]">
                      KOSONGKAN SELURUH DATA SISTEM
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab !== 'backup' && activeTab !== 'reset' && (
              <div className="pt-4">
                <button type="submit" disabled={saving} className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-black font-bold rounded-xl shadow-lg shadow-[#d4af37]/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50">
                  {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
