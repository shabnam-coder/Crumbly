'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CakeSlice, CheckCircle2, Coffee, Gift, Search, Sparkles } from 'lucide-react'
import { Header, ProductCard, CartDrawer, useMarketplace } from '@/components/marketplace-shell'
import { categories } from '@/lib/marketplace-data'

const categoryImages: Record<string, string> = {
  Cakes:
    "https://images.immediate.co.uk/production/volatile/sites/30/2013/05/easy-lemon-layer-cake-hero-e54adca.jpg",

  Cupcakes:
    "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=700&q=85",

  Cookies:
    "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",

  Pastries:
    "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85",
};

export default function HomePage() {
  const market = useMarketplace()
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const shown = market.allProducts.filter((p) => (category === 'All' || p.category === category) && `${p.name} ${p.seller}`.toLowerCase().includes(query.toLowerCase()))

  return (
    <main className="min-h-screen overflow-hidden">
      <Header count={market.count} user={market.user} onCart={() => setCartOpen(true)} />

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:pb-24 md:pt-20">
        <div className="animate-rise">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground">Har kuni yangi va mehr bilan</p>
          <h1 className="max-w-xl font-serif text-5xl leading-[0.95] tracking-tight text-primary md:text-7xl">Shirin kunlar <em className="font-normal text-accent-foreground">shu yerdan</em> boshlanadi.</h1>
          <p className="mt-7 max-w-md text-base leading-7 text-muted-foreground">Mahalliy novvoylar tayyorlagan yangi tort, pishiriq va qahvalarni bir joydan toping.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#mahsulotlar" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5">Shirinliklarni ko‘rish <ArrowRight size={16} /></a><Link href="/sotuvchi" className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-primary transition hover:bg-secondary">Sotuvchi bo‘lish</Link></div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground"><span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-accent-foreground" /> Yangi mahsulotlar</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-accent-foreground" /> Ishonchli sotuvchilar</span></div>
        </div>
        <div className="relative animate-float overflow-hidden rounded-[2rem] bg-secondary shadow-2xl shadow-primary/10"><img src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1400&q=85" alt="Yangi shirinliklar" className="aspect-[4/3] w-full object-cover" /><div className="absolute bottom-5 left-5 rounded-2xl bg-card/95 px-4 py-3 shadow-lg"><p className="text-xs text-muted-foreground">Bugungi tavsiya</p><p className="font-serif text-xl text-primary">Malinali kruassan</p></div></div>
      </section>

      <section className="bg-primary px-5 py-9 text-primary-foreground md:px-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5"><div className="flex items-center gap-4"><Coffee size={28} /><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/65">Qahva va pishiriq</p><p className="mt-1 font-serif text-2xl">Issiq qahva, yumshoq tong.</p></div></div><Link href="/mahsulotlar?category=Qahva" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:brightness-95">Qahva menyusi <ArrowRight size={15} /></Link></div></section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20"><div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground">Tanlov</p><h2 className="mt-2 font-serif text-4xl text-primary md:text-5xl">Nimani xohlaysiz?</h2></div><Link href="/mahsulotlar" className="hidden items-center gap-2 text-sm font-semibold text-primary md:flex">Barchasini ko‘rish <ArrowRight size={16} /></Link></div><div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">{categories.filter((c) => c !== 'All').map((item) => <button key={item} onClick={() => { setCategory(item); document.getElementById('mahsulotlar')?.scrollIntoView({ behavior: 'smooth' }) }} className="group overflow-hidden rounded-3xl bg-secondary text-left"><img src={categoryImages[item]} alt={item} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" /><p className="px-4 py-4 font-serif text-lg text-primary">{item}</p></button>)}</div></section>

      <section id="mahsulotlar" className="bg-secondary/45 px-5 py-16 md:px-8 md:py-20"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground">Mahalliy novvoylardan</p><h2 className="mt-2 font-serif text-4xl text-primary md:text-5xl">Bugun mashhur</h2></div><div className="flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${category === item ? 'bg-primary text-primary-foreground' : 'bg-card text-primary hover:bg-secondary'}`}>{item === 'All' ? 'Barchasi' : item}</button>)}</div></div><div className="mt-8 flex flex-col gap-4 md:flex-row"><label className="flex flex-1 items-center gap-3 rounded-full bg-card px-5 py-3 text-sm text-muted-foreground"><Search size={17} /><span className="sr-only">Mahsulot qidirish</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Shirinlik qidiring..." className="w-full bg-transparent outline-none placeholder:text-muted-foreground" /></label><Link href="/mahsulotlar" className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-primary hover:bg-card">Katalogni ochish <ArrowRight size={16} /></Link></div><div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{shown.slice(0, 6).map((product) => <ProductCard key={product.id} product={product} onAdd={market.add} />)}</div>{shown.length === 0 && <p className="py-12 text-center text-muted-foreground">Bu qidiruv bo‘yicha mahsulot topilmadi.</p>}</div></section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20"><div className="grid gap-6 md:grid-cols-3"><div className="rounded-3xl bg-card p-7 shadow-sm"><CakeSlice className="text-accent-foreground" size={28} /><h3 className="mt-5 font-serif text-2xl text-primary">Tanlang</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Sevimli shirinligingizni toping va savatga qo‘shing.</p></div><div className="rounded-3xl bg-card p-7 shadow-sm"><Gift className="text-accent-foreground" size={28} /><h3 className="mt-5 font-serif text-2xl text-primary">Buyurtma bering</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Manzilingizni kiriting, qolganini biz hal qilamiz.</p></div><div className="rounded-3xl bg-primary p-7 text-primary-foreground"><Sparkles size={28} /><h3 className="mt-5 font-serif text-2xl">Mazadan bahramand bo‘ling</h3><p className="mt-2 text-sm leading-6 text-primary-foreground/75">Yangi tayyorlangan mahsulot eshigingizgacha yetib boradi.</p></div></div></section>

      <section className="mx-5 mb-16 overflow-hidden rounded-[2rem] bg-accent px-6 py-12 md:mx-auto md:max-w-7xl md:px-14 md:py-14"><div className="flex flex-col justify-between gap-7 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground">Siz ham qo‘shiling</p><h2 className="mt-2 max-w-lg font-serif text-4xl leading-tight text-primary">Pishirganlaringizni minglab xaridorlarga taqdim eting.</h2></div><Link href="/sotuvchi" className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:-translate-y-0.5">Sotuvchi paneli <ArrowRight size={16} /></Link></div></section>

      <footer className="border-t border-border px-5 py-8 md:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-muted-foreground md:flex-row"><p className="font-serif text-xl text-primary">Crumbly</p><p>Mahalliy ta’m, samimiy hikoya.</p><p>© 2026 Crumbly</p></div></footer>
      {cartOpen && <CartDrawer items={market.items} total={market.total} change={market.change} onClose={() => setCartOpen(false)} onCheckout={() => { window.location.href = '/buyurtma' }} />}
    </main>
  )
}
