export interface PdfConfig {
  pageSize?: 'A4' | 'Letter' | 'Legal'
  orientation?: 'portrait' | 'landscape'
  margin?: number
  fontFamily?: string
  fontSize?: number
}

const defaultConfig: PdfConfig = {
  pageSize: 'A4',
  orientation: 'portrait',
  margin: 20,
  fontFamily: 'Arial',
  fontSize: 12,
}

export function generateInvoice(
  data: {
    invoiceNumber: string
    customerName: string
    date: string
    items: { name: string; qty: number; price: number }[]
    total: number
    status: string
  },
  config: PdfConfig = defaultConfig
): string {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: ${config.fontFamily}, sans-serif; font-size: ${config.fontSize}px; }
          .header { text-align: center; margin-bottom: 20px; }
          .info { margin-bottom: 15px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f5f5f5; }
          .total { text-align: right; margin-top: 15px; font-weight: bold; }
          .footer { margin-top: 30px; text-align: center; font-size: 10px; color: #888; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>INVOICE</h1>
          <p>${data.invoiceNumber}</p>
        </div>
        <div class="info">
          <p><strong>Customer:</strong> ${data.customerName}</p>
          <p><strong>Date:</strong> ${data.date}</p>
          <p><strong>Status:</strong> ${data.status}</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${data.items
              .map(
                (item) => `
              <tr>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>Rp ${item.price.toLocaleString('id-ID')}</td>
                <td>Rp ${(item.qty * item.price).toLocaleString('id-ID')}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
        <div class="total">
          <p>Total: Rp ${data.total.toLocaleString('id-ID')}</p>
        </div>
        <div class="footer">
          <p>Thank you for your business!</p>
        </div>
      </body>
    </html>
  `

  return html
}

export function printHtml(html: string): void {
  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  printWindow.document.write(html)
  printWindow.document.close()
  printWindow.focus()
  setTimeout(() => {
    printWindow.print()
    printWindow.close()
  }, 250)
}

export async function downloadAsPdf(
  html: string,
  filename: string = 'document.pdf'
): Promise<void> {
  // Requires jsPDF and html2canvas libraries
  console.log('Download PDF:', filename)

  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  printWindow.document.write(html)
  printWindow.document.close()
}
