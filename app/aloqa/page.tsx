'use client'

import { useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { Header, useMarketplace } from '@/components/marketplace-shell'

export default function ContactPage() {
  const marketplace = useMarketplace()
  const [sent, setSent] = useState(false)
  return (
    <main className="min-h-screen">
      <Header count={marketplace.count} user={marketplace.user} onCart={() => { window.location.href = '/buyurtma' }} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground">Aloqa</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-primary">Savolingiz bormi? Biz bilan bog‘laning.</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">Buyurtma, sotuvchilik yoki hamkorlik haqida savollaringiz bo‘lsa, yozing. Jamoamiz sizga yordam berishdan xursand.</p>
          <div className="mt-10 space-y-5 text-sm text-muted-foreground"><p className="flex items-center gap-3"><Phone size={18} className="text-primary" /> +998 71 200 20 20</p><p className="flex items-center gap-3"><Mail size={18} className="text-primary" /> salom@crumbly.uz</p><p className="flex items-center gap-3"><MapPin size={18} className="text-primary" /> Toshkent shahri</p></div>
        </div>
        <form onSubmit={(event) => { event.preventDefault(); setSent(true) }} className="rounded-3xl bg-card p-6 shadow-sm md:p-8">
          {sent ? <div className="flex min-h-72 flex-col items-center justify-center text-center"><CheckCircle2 size={42} className="text-primary" /><h2 className="mt-5 font-serif text-3xl text-primary">Xabaringiz yuborildi</h2><p className="mt-2 text-muted-foreground">Tez orada siz bilan bog‘lanamiz.</p><button type="button" onClick={() => setSent(false)} className="mt-6 rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-primary">Yana xabar yozish</button></div> : <div className="space-y-5"><div><label htmlFor="name" className="text-sm font-semibold text-primary">Ismingiz</label><input id="name" required className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20" placeholder="Ismingizni kiriting" /></div><div><label htmlFor="email" className="text-sm font-semibold text-primary">Telefon yoki email</label><input id="email" required className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20" placeholder="Bog‘lanish ma’lumotingiz" /></div><div><label htmlFor="message" className="text-sm font-semibold text-primary">Xabaringiz</label><textarea id="message" required rows={5} className="mt-2 w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20" placeholder="Savolingizni yozing" /></div><button type="submit" className="w-full rounded-full bg-primary py-3.5 font-semibold text-primary-foreground transition hover:-translate-y-0.5">Xabar yuborish</button></div>}
        </form>
      </section>
    </main>
  )
}
