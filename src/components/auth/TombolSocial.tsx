import React from 'react'

interface TombolSosialProps {
  penyedia: 'google' | 'facebook' | 'github' | 'apple'
  padaKlik: () => void
  teks?: string
  muat?: boolean
  className?: string
}

const ikonSosial: Record<string, string> = {
  google: 'G',
  facebook: 'f',
  github: '⌘',
  apple: '🍎',
}

const warnaSosial: Record<string, string> = {
  google: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50',
  facebook: 'bg-blue-600 text-white hover:bg-blue-700',
  github: 'bg-gray-800 text-white hover:bg-gray-900',
  apple: 'bg-black text-white hover:bg-gray-900',
}

export const SocialBtn: React.FC<TombolSosialProps> = ({
  penyedia,
  padaKlik,
  teks,
  muat = false,
  className = '',
}) => {
  const label = teks || `Masuk dengan ${penyedia.charAt(0).toUpperCase() + penyedia.slice(1)}`

  return (
    <button
      type="button"
      onClick={padaKlik}
      disabled={muat}
      className={`w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 ${warnaSosial[penyedia]} ${className}`}
    >
      {muat ? (
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        <span className="text-lg">{ikonSosial[penyedia]}</span>
      )}
      {label}
    </button>
  )
}
