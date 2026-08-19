import { NextResponse } from 'next/server'
import { getProduct } from '@/lib/marketplace-data'

const orders: unknown[] = []

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body || !Array.isArray(body.items) || body.items.length === 0 || !body.customer?.name || !body.customer?.phone) {
    return NextResponse.json({ error: 'Please provide items, name, and phone.' }, { status: 400 })
  }

  const items = body.items.map((item: { id: string; quantity: number; size?: string }) => {
    const product = getProduct(item.id)
    if (!product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) return null
    const size = product.sizes.find((option) => option.label === item.size) ?? product.sizes[0]
    return { id: product.id, name: product.name, size: size.label, quantity: item.quantity, unitPrice: product.price + size.price }
  })

  if (items.some((item: unknown) => !item)) return NextResponse.json({ error: 'One or more items are invalid.' }, { status: 400 })

  const order = { id: `BK-${Date.now().toString().slice(-6)}`, status: 'received', createdAt: new Date().toISOString(), ...body, items }
  orders.push(order)
  return NextResponse.json({ order }, { status: 201 })
}
