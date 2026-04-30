export function exportToCSV<T extends Record<string, unknown>>(data: T[], filename: string): void {
  if (!data.length) {
    console.error('No data to export')
    return
  }

  const headers = Object.keys(data[0]) as (keyof T)[]
  const csvRows = [
    headers.join(','),
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header]
          return typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : String(value ?? '')
        })
        .join(',')
    ),
  ]

  const content = csvRows.join('\n')
  downloadFile(content, `${filename}.csv`, 'text/csv')
}

export function exportToJSON<T>(data: T[], filename: string): void {
  const content = JSON.stringify(data, null, 2)
  downloadFile(content, `${filename}.json`, 'application/json')
}

function downloadFile(content: string, filename: string, mimeType: string): void {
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

export async function exportToPdf(
  element: HTMLElement,
  filename: string,
  options?: {
    margin?: number
    filename?: string
    image?: { type: string; quality: number }
    html2canvas?: unknown
    jsPDF?: unknown
  }
): Promise<void> {
  // Implementation requires html2canvas and jspdf libraries
  console.log('Export PDF:', element, filename, options)
}

export function printElement(elementId: string): void {
  const element = document.getElementById(elementId)
  if (!element) return

  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Print</title>
        <style>
          body { font-family: Arial, sans-serif; }
          @media print {
            body { margin: 0; }
          }
        </style>
      </head>
      <body>${element.innerHTML}</body>
    </html>
  `)

  printWindow.document.close()
  printWindow.focus()
  setTimeout(() => {
    printWindow.print()
    printWindow.close()
  }, 100)
}
