import './globals.css'

export const metadata = {
  title: 'Extraordinary Mother\'s Day',
  description: 'A deeply optimized cinematic experience for Mother\'s Day',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
