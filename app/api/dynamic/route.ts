import { NextRequest, NextResponse } from 'next/server'
import fetchDynamicHTML from '@/data/fetch-dynamic-html'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const url = searchParams.get('url')
  const waitUntilSelector = searchParams.get('waitUntilSelector')

  if (!url || !waitUntilSelector) {
    return NextResponse.json(
      { error: 'Missing url or waitUntilSelector parameter' },
      { status: 400 }
    )
  }

  try {
    const html = await fetchDynamicHTML({ url, waitUntilSelector })
    return NextResponse.json({ html }, { status: 200 })
  } catch (err) {
    console.error(err)
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
