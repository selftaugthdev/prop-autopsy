import { affiliateLinks } from '@/lib/firms'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ firm: string }> }
) {
  const { firm } = await params
  const url = affiliateLinks[firm]
  if (!url) {
    return new Response('Firm not found', { status: 404 })
  }
  return Response.redirect(url, 302)
}
