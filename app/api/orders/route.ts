export const dynamic = 'force-dynamic'

const regions = ['gru1', 'iad1', 'fra1', 'hnd1']

export async function GET(request: Request) {
  const url = new URL(request.url)
  const id = url.searchParams.get('id') ?? String(Math.floor(Math.random() * 9000) + 1000)
  const region = regions[Math.floor(Math.random() * regions.length)]
  const started = Date.now()
  console.log(`[orders] lookup order=${id} region=${region}`)
  await new Promise((resolve) => setTimeout(resolve, 40 + Math.random() * 400))
  const roll = Math.random()
  if (roll < 0.15) {
    console.error(`[orders] database timeout order=${id} after ${Date.now() - started}ms`)
    return Response.json({ error: 'Database timeout' }, { status: 504 })
  }
  if (roll < 0.35) {
    console.warn(`[orders] cache miss order=${id}, falling back to origin`)
  }
  console.log(`[orders] served order=${id} in ${Date.now() - started}ms`)
  return Response.json({ id, region, status: 'shipped' })
}
