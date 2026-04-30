export function useExport() {
  const exportToCSV = (data: unknown[], filename: string) => {
    if (!data.length) {
      console.error('No data to export')
      return
    }

    const firstRow = data[0] as Record<string, unknown>
    const headers = Object.keys(firstRow)
    const csvRows = [
      headers.join(','),
      ...data.map((row) => {
        const r = row as Record<string, unknown>
        return headers
          .map((header) => {
            const value = r[header]
            return typeof value === 'string' ? `"${value}"` : value
          })
          .join(',')
      }),
    ]

    const content = csvRows.join('\n')
    downloadFile(content, `${filename}.csv`, 'text/csv')
  }

  const exportToJSON = (data: unknown[], filename: string) => {
    const content = JSON.stringify(data, null, 2)
    downloadFile(content, `${filename}.json`, 'application/json')
  }

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const exportToPDF = async (data: unknown[], _filename: string) => {
    // Implementation depends on PDF library used
    console.log('Export to PDF:', data)
  }

  return {
    exportToCSV,
    exportToJSON,
    exportToPDF,
  }
}
