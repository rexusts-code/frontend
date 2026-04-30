import toast from 'react-hot-toast'

interface PembuatToast {
  sukses: (pesan: string) => void
  kesalahan: (pesan: string) => void
  muat: (pesan: string) => void
  kosong: (pesan: string) => void
}

export const useToast = (): PembuatToast => {
  return {
    sukses: (pesan: string) => {
      toast.success(pesan, {
        duration: 3000,
        style: {
          background: '#dcfce7',
          color: '#166534',
        },
      })
    },
    kesalahan: (pesan: string) => {
      toast.error(pesan, {
        duration: 4000,
        style: {
          background: '#fee2e2',
          color: '#991b1b',
        },
      })
    },
    muat: (pesan: string) => {
      toast.loading(pesan, {
        style: {
          background: '#eff6ff',
          color: '#1e40af',
        },
      })
    },
    kosong: (pesan: string) => {
      toast(pesan, {
        duration: 3000,
        style: {
          background: '#f3f4f6',
          color: '#374151',
        },
      })
    },
  }
}
