import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = { title: 'Crumbly — Mahalliy pishiriqlar bozori', description: 'Mahalliy novvoylardan yangi tort, pishiriq va shirinliklar.' }
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#e8f0df' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="uz" className="bg-background"><body>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html> }
