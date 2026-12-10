export const dynamic = 'force-static';

export async function GET() {
  return Response.json({ ok: true, version: process.env.NEXT_PUBLIC_APP_VERSION || 'dev' },
    { headers: { 'Cache-Control': 'no-store' } });
}
