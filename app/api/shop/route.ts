import { NextRequest, NextResponse } from 'next/server';
import { fetchShopDataFromSheet, resolveShopIdentifier } from '@/lib/google-sheets';

export async function GET(req: NextRequest) {
  const idParam =
    req.nextUrl.searchParams.get('id') ||
    req.nextUrl.searchParams.get('gid') ||
    req.nextUrl.searchParams.get('tab') ||
    req.nextUrl.searchParams.get('shop');
  const hostHeader = req.headers.get('x-forwarded-host') || req.headers.get('host');

  const identifier = resolveShopIdentifier({
    idParam,
    hostHeader,
  });

  const shopData = await fetchShopDataFromSheet(identifier);

  return NextResponse.json(shopData, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
