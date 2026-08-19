import { NextResponse } from 'next/server'
import { products } from '@/lib/marketplace-data'

export async function GET() {
  return NextResponse.json({ products })
}
