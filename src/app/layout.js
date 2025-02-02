import '@/styles/globals.css'

export const metadata = {
  title: 'Invoice Creator',
  description: 'Create and manage your invoices easily',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  )
}