'use client'

import Link from 'next/link'
import { Heart, Leaf, ShieldCheck, Users } from 'lucide-react'
import { Header, useMarketplace } from '@/components/marketplace-shell'

export default function AboutPage() {
  const marketplace = useMarketplace()
  return (
    <main className="min-h-screen">
      <Header count={marketplace.count} user={marketplace.user} onCart={() => { window.location.href = '/buyurtma' }} />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground">Biz haqimizda</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-primary md:text-7xl">Har bir shirinlikda mehr va uy ta’mi.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">Crumbly — mahalliy novvoylar va shirinlik ustalarini siz bilan bog‘laydigan qulay bozor. Biz yangi, sifatli va mehr bilan tayyorlangan mahsulotlarni bir joyga jamlaymiz.</p>
          <Link href="/mahsulotlar" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:-translate-y-0.5">Shirinliklarni ko‘rish</Link>
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-4">
          {[[Heart, 'Mehr bilan tayyorlanadi', 'Har bir buyurtma kichik ustaxonadagi katta e’tibor bilan tayyorlanadi.'], [Leaf, 'Yangi mahsulotlar', 'Mahalliy va yangi masalliqlarni qadrlaymiz.'], [ShieldCheck, 'Ishonchli tanlov', 'Sotuvchilar va mahsulotlar haqida aniq ma’lumot beramiz.'], [Users, 'Mahalliy hamjamiyat', 'Uy shirinliklari ustalarini qo‘llab-quvvatlaymiz.']].map(([Icon, title, text]) => <article key={title as string} className="rounded-3xl bg-card p-6 shadow-sm"><Icon size={23} className="text-primary" /><h2 className="mt-6 font-serif text-xl text-primary">{title as string}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{text as string}</p></article>)}
        </div>
      </section>
    </main>
  )
}
