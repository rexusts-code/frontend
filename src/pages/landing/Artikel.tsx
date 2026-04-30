
export function Articles() {
  const articles = [
    {
      title: '5 Tips Merawat Rambut Pria',
      excerpt: 'Rambut sehat dimulai dari perawatan yang tepat. Simak tips lengkapnya...',
      date: '15 April 2026',
      category: 'Tips',
      image: '',
    },
    {
      title: 'Tren Gaya Rambut Pria 2026',
      excerpt: 'Update terbaru tren gaya rambut yang sedang populer tahun ini...',
      date: '10 April 2026',
      category: 'Tren',
      image: '',
    },
    {
      title: 'Cara Memilih Barber yang Tepat',
      excerpt: 'Jangan salah pilih! Ini kriteria barber profesional yang perlu kamu tahu...',
      date: '5 April 2026',
      category: 'Guide',
      image: '',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold">Artikel & Tips</h1>
          <p className="text-blue-100 mt-2">Info terbaru seputar grooming pria</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article key={article.title} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                {article.image ? (
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-6xl">💈</span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-400">{article.date}</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Baca Selengkapnya →
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}
