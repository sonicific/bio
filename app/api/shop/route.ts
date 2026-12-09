import { NextRequest, NextResponse } from 'next/server';
import { fetchShopDataFromSheet, resolveShopTab } from '@/lib/google-sheets';

export async function GET(req: NextRequest) {
  const queryTab = req.nextUrl.searchParams.get('tab') || req.nextUrl.searchParams.get('shop');
  const hostHeader = req.headers.get('x-forwarded-host') || req.headers.get('host');

  const tabName = resolveShopTab({
    queryShop: queryTab,
    hostHeader,
  });

  const shopData = await fetchShopDataFromSheet(tabName);

  return NextResponse.json(shopData, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
