export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { items?: number } | null
  if (!body?.items) {
    console.warn('[checkout] rejected: empty cart')
    return Response.json({ error: 'Cart is empty' }, { status: 400 })
  }
  if (body.items > 20) {
    console.error(`[checkout] payment provider declined cart with ${body.items} items`)
    return Response.json({ error: 'Payment declined' }, { status: 402 })
  }
  console.log(`[checkout] created session for ${body.items} items`)
  return Response.json({ session: crypto.randomUUID() }, { status: 201 })
}
