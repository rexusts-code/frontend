import React, { createContext, useContext } from 'react'

interface Tab {
  id: string
  label: string
  nonaktif?: boolean
}

interface TabsProps {
  tab: Tab[]
  aktif: string
  padaUbah: (id: string) => void
  varian?: 'garis' | 'pil'
  className?: string
}

interface KontenTabProps {
  id: string
  anak: React.ReactNode
}

const TabsContext = createContext<{ aktif: string } | null>(null)

export const Tabs: React.FC<TabsProps> = ({
  tab,
  aktif,
  padaUbah,
  varian = 'garis',
  className = '',
}) => {
  return (
    <TabsContext.Provider value={{ aktif }}>
      <div className={className}>
        <div
          className={`flex border-b ${varian === 'garis' ? 'border-gray-200' : ''}`}
        >
          {tab.map((t) => (
            <button
              key={t.id}
              onClick={() => !t.nonaktif && padaUbah(t.id)}
              disabled={t.nonaktif}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                t.id === aktif
                  ? varian === 'garis'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'bg-blue-100 text-blue-700 rounded-t-lg'
                  : 'text-gray-500 hover:text-gray-700'
              } ${t.nonaktif ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </TabsContext.Provider>
  )
}

export const TabContent: React.FC<KontenTabProps> = ({ id, anak }) => {
  const context = useContext(TabsContext)

  if (!context || context.aktif !== id) {
    return null
  }

  return <div className="p-4">{anak}</div>
}
