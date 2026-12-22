import { NextResponse } from 'next/server'
import { getPayload } from '@/lib/payload'
import { getBindings } from '@/lib/cloudflare'

/* Connectivity probe for Worker verification and uptime monitoring.
 * Returns shape-stable JSON so external tooling can parse it. */
export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  const out: {
    db: 'ok' | 'fail'
    payload: 'ok' | 'fail'
    schema: 'ok' | 'fail'
    error?: string
    timestamp: string
  } = {
    db: 'fail',
    payload: 'fail',
    schema: 'fail',
    timestamp: new Date().toISOString(),
  }

  try {
    const { D1 } = await getBindings()
    await D1.prepare('SELECT 1').first()
    out.db = 'ok'
    const payload = await getPayload()
    out.payload = 'ok'
    const r = await payload.count({ collection: 'users', overrideAccess: true })
    if (typeof r.totalDocs === 'number') out.schema = 'ok'
    return NextResponse.json(out)
  } catch {
    out.error = 'CMS storage is unavailable'
    return NextResponse.json(out, { status: 503 })
  }
}
