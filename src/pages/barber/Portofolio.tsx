import { useState, useEffect } from 'react'
import { BarberLayout } from '../../components/layout/TataLetakTukangCukur'
import { getBarberPortfolio, addPortfolio, deletePortfolio, getBarbers } from '../../api/tukangCukur'
import { uploadImage } from '../../api/unggah'
import { useAuth } from '../../hooks/indeks'
import { PhotoIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

export default function BarberPortfolio() {
  const { user } = useAuth()
  const [portfolio, setPortfolio] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [barberId, setBarberId] = useState<number | null>(null)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    const fetchBarber = async () => {
      try {
        const r = await getBarbers()
        const me = r.data.find((b: any) => b.user_id === user?.id)
        if (me) {
          setBarberId(me.id)
          const p = await getBarberPortfolio(me.id)
          setPortfolio(p.data)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    if (user) fetchBarber()
  }, [user])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !barberId) return

    setUploading(true)
    try {
      const res = await uploadImage(file)
      const imageUrl = res.data.url

      const newItem = await addPortfolio(barberId, { image: imageUrl })
      setPortfolio([newItem.data, ...portfolio])
      toast.success('Foto berhasil ditambahkan')
    } catch (err) {
      toast.error('Gagal mengupload foto')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus foto ini?')) return
    try {
      await deletePortfolio(id)
      setPortfolio(portfolio.filter(p => p.id !== id))
      toast.success('Foto dihapus')
    } catch (err) {
      toast.error('Gagal menghapus foto')
    }
  }

  if (loading) return <BarberLayout title="Portfolio"><div className="py-20 text-center">Memuat...</div></BarberLayout>

  return (
    <BarberLayout title="Portfolio" subtitle="Kumpulan hasil karya terbaikmu">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Add Button */}
        <label className="relative aspect-square border-2 border-dashed border-gray-800 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-[#d4af37] transition-colors bg-[#111]">
          <input type="file" className="hidden" onChange={handleUpload} accept="image/*" disabled={uploading} />
          {uploading ? (
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#d4af37]" />
          ) : (
            <>
              <PlusIcon className="w-8 h-8 text-gray-500 mb-2" />
              <span className="text-gray-500 text-xs font-medium">Tambah Foto</span>
            </>
          )}
        </label>

        {portfolio.map((item) => (
          <div key={item.id} className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-900 border border-gray-800">
            <img src={item.image.startsWith('http') ? item.image : item.image} 
                 alt="Portfolio" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <button onClick={() => handleDelete(item.id)} className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors">
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {portfolio.length === 0 && !uploading && (
        <div className="py-20 text-center">
          <PhotoIcon className="w-12 h-12 text-gray-700 mx-auto mb-4" />
          <p className="text-gray-500">Belum ada foto portfolio</p>
        </div>
      )}
    </BarberLayout>
  )
}
