interface PortfolioItem {
  id: string
  imageUrl: string
  title: string
  serviceName: string
  date: string
}

interface BarberPortfolioProps {
  items?: PortfolioItem[]
}

export function BarberPortfolio({ items = [] }: BarberPortfolioProps) {
  const defaultItems: PortfolioItem[] = [
    { id: '1', imageUrl: '', title: 'Fade Cut', serviceName: 'Haircut', date: '2026-04' },
    { id: '2', imageUrl: '', title: 'Classic Pompadour', serviceName: 'Styling', date: '2026-04' },
    { id: '3', imageUrl: '', title: 'Beard Trim', serviceName: 'Beard', date: '2026-03' },
    { id: '4', imageUrl: '', title: 'Modern Quiff', serviceName: 'Haircut', date: '2026-03' },
  ]

  const portfolioItems = items.length === 0 ? defaultItems : items

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio</h3>

      <div className="grid grid-cols-2 gap-3">
        {portfolioItems.map((item) => (
          <div key={item.id} className="relative group cursor-pointer">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full aspect-square object-cover rounded-lg"
              />
            ) : (
              <div className="w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-4xl">💇</span>
              </div>
            )}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg transition-all flex items-end p-3">
              <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="font-medium text-sm">{item.title}</p>
                <p className="text-xs text-gray-300">{item.serviceName}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 text-sm text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 font-medium">
        Lihat Semua Portfolio
      </button>
    </div>
  )
}
