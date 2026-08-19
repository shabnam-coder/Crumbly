'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { products as seedProducts, type Product } from '@/lib/marketplace-data'

export type CartItem = Product & { quantity: number; size: string; unitPrice: number }

export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') return seedProducts
  try { return [...seedProducts, ...JSON.parse(localStorage.getItem('crumbly_products') || '[]')] } catch { return seedProducts }
}

export function useMarketplace() {
  const [items, setItems] = useState<CartItem[]>([])
  const [allProducts, setAllProducts] = useState<Product[]>(seedProducts)
  const [user, setUser] = useState<{ phone: string; name: string } | null>(null)
  useEffect(() => { setAllProducts(getStoredProducts()); try { setItems(JSON.parse(localStorage.getItem('crumbly_cart') || '[]')); setUser(JSON.parse(localStorage.getItem('crumbly_user') || 'null')) } catch {} }, [])
  useEffect(() => { if (typeof window !== 'undefined') localStorage.setItem('crumbly_cart', JSON.stringify(items)) }, [items])
  function add(product: Product, size = product.sizes[0]?.label || 'Standart') { const price = product.price + (product.sizes.find((s) => s.label === size)?.price || 0); setItems((current) => { const found = current.find((i) => i.id === product.id && i.size === size); return found ? current.map((i) => i === found ? { ...i, quantity: i.quantity + 1 } : i) : [...current, { ...product, size, unitPrice: price, quantity: 1 }] }) }
  function change(id: string, size: string, amount: number) { setItems((current) => current.map((i) => i.id === id && i.size === size ? { ...i, quantity: i.quantity + amount } : i).filter((i) => i.quantity > 0)) }
  function logout() { localStorage.removeItem('crumbly_user'); setUser(null) }
  return { items, setItems, allProducts, user, setUser, add, change, logout, count: items.reduce((n, i) => n + i.quantity, 0), total: items.reduce((n, i) => n + i.unitPrice * i.quantity, 0) }
}

export function Header({ count = 0, user, onCart }: { count?: number; user?: { name: string } | null; onCart?: () => void }) {
  const [open, setOpen] = useState(false)
  const links = [['/', 'Bosh sahifa'], ['/mahsulotlar', 'Mahsulotlar'], ['/haqida', 'Biz haqimizda'], ['/aloqa', 'Aloqa'],]
  return <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8"><Link href="/" className="font-serif text-2xl font-semibold text-primary">Crumbly</Link><nav className="hidden items-center gap-6 text-sm font-medium md:flex">{links.map(([href, label]) => <Link key={href} href={href} className="text-muted-foreground transition hover:text-primary">{label}</Link>)}</nav><div className="flex items-center gap-2"><Link href={user ? '/sotuvchi' : '/kirish'} className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary sm:flex"><UserRound size={17}/>{user ? 'Sotuvchi paneli' : 'Kirish'}</Link><button onClick={onCart} aria-label="Savatni ochish" className="relative rounded-full p-2 text-primary hover:bg-secondary"><ShoppingBag size={20}/>{count > 0 && <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{count}</span>}</button><button onClick={() => setOpen(!open)} aria-label="Menyuni ochish" className="rounded-full p-2 md:hidden">{open ? <X size={20}/> : <Menu size={20}/>}</button></div></div>{open && <nav className="grid gap-1 border-t border-border px-5 py-3 md:hidden">{links.map(([href, label]) => <Link onClick={() => setOpen(false)} key={href} href={href} className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-secondary">{label}</Link>)}<Link href={user ? '/sotuvchi' : '/kirish'} className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-secondary">{user ? 'Sotuvchi paneli' : 'Kirish'}</Link></nav>}</header>
}

export function ProductCard({ product, onAdd }: { product: Product; onAdd: (p: Product) => void }) { return <article className="group"><Link href={`/mahsulotlar/${product.id}`}><div className="overflow-hidden rounded-3xl bg-secondary"><img src={product.image} alt={product.name} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"/></div></Link><div className="mt-4 flex items-start justify-between gap-3"><div><Link href={`/mahsulotlar/${product.id}`} className="font-serif text-xl text-primary hover:underline">{product.name}</Link><p className="mt-1 text-sm text-muted-foreground">{product.seller} · {product.location}</p><p className="mt-2 text-sm font-semibold text-primary">{product.price.toLocaleString('uz-UZ')} so‘m dan</p></div><button onClick={() => onAdd(product)} className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:-translate-y-0.5">Savatga</button></div></article> }

export function CartDrawer({ items, total, change, onClose, onCheckout }: { items: CartItem[]; total: number; change: (id: string, size: string, n: number) => void; onClose: () => void; onCheckout: () => void }) { return <div className="fixed inset-0 z-50 bg-primary/30 backdrop-blur-sm"><aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-card p-6 shadow-2xl"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-accent-foreground">Savat</p><h2 className="font-serif text-3xl text-primary">Buyurtmangiz</h2></div><button onClick={onClose} aria-label="Savatni yopish" className="rounded-full p-2 hover:bg-secondary"><X size={18}/></button></div>{items.length === 0 ? <div className="flex flex-1 items-center justify-center text-center text-muted-foreground">Savat hozircha bo‘sh.</div> : <><div className="mt-8 flex-1 space-y-5 overflow-y-auto">{items.map((item) => <div key={`${item.id}-${item.size}`} className="flex gap-3"><img src={item.image} alt="" className="size-20 rounded-xl object-cover"/><div className="min-w-0 flex-1"><p className="font-serif text-lg text-primary">{item.name}</p><p className="text-xs text-muted-foreground">{item.size}</p><div className="mt-2 flex items-center gap-3"><button onClick={() => change(item.id, item.size, -1)} className="rounded-full border border-border px-2">−</button><span>{item.quantity}</span><button onClick={() => change(item.id, item.size, 1)} className="rounded-full border border-border px-2">+</button></div></div></div>)}</div><div className="border-t border-border pt-5"><div className="mb-4 flex justify-between"><span>Jami</span><strong>{total.toLocaleString('uz-UZ')} so‘m</strong></div><button onClick={onCheckout} className="w-full rounded-full bg-primary py-3.5 font-semibold text-primary-foreground hover:bg-primary/90">Buyurtma berish</button></div></>}</aside></div> }

export function useProducts() { const [products, setProducts] = useState<Product[]>(seedProducts); useEffect(() => setProducts(getStoredProducts()), []); return useMemo(() => products, [products]) }

export function SellerButton({ user }: { user?: { name: string } | null }) { if (!user) return null; return <Link href="/sotuvchi" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5">Sotuvchi paneli</Link> }

export function ProtectedSellerNotice() { return <div className="rounded-2xl border border-border bg-card p-6 text-center"><p className="font-semibold text-primary">Bu sahifa faqat tizimga kirgan sotuvchilar uchun.</p><Link href="/kirish" className="mt-4 inline-block rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Tizimga kirish</Link></div> }
