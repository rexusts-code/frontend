import { ArrowDownTrayIcon } from '../../icons/indeks'
import toast from 'react-hot-toast'

interface ExportBtnProps<T> {
  data?: T[]
  filename?: string
  format?: 'csv' | 'json'
  variant?: 'default' | 'icon'
  children?: React.ReactNode
}

export function ExportBtn<T extends Record<string, unknown>>({
  data = [],
  filename = 'export',
  format = 'csv',
  variant = 'default',
  children,
}: ExportBtnProps<T>) {
  const handleExport = () => {
    if (!data || data.length === 0) {
      toast.error('Tidak ada data untuk diekspor')
      return
    }

    let content: string
    let mimeType: string
    let extension: string

    if (format === 'json') {
      content = JSON.stringify(data, null, 2)
      mimeType = 'application/json'
      extension = 'json'
    } else {
      // CSV export
      const firstRow = data[0]
      const headers = Object.keys(firstRow)
      const csvRows = [
        headers.join(','),
        ...data.map((row) =>
          headers.map((header) => {
            const value = row[header as keyof T]
            return typeof value === 'string' ? `"${value}"` : String(value)
          }).join(',')
        ),
      ]
      content = csvRows.join('\n')
      mimeType = 'text/csv'
      extension = 'csv'
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${filename}.${extension}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    toast.success(`File ${filename}.${extension} berhasil diunduh`)
  }

  if (variant === 'icon') {
    return (
      <button
        onClick={handleExport}
        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        title="Export data"
      >
        <ArrowDownTrayIcon className="w-5 h-5" />
      </button>
    )
  }

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
    >
      <ArrowDownTrayIcon className="w-5 h-5" />
      {children || 'Export'}
    </button>
  )
}
