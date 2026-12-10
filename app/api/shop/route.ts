import { after, NextRequest, NextResponse } from 'next/server';
import { fetchShopDataFromSheet, resolveShopIdentifier } from '@/lib/google-sheets';
import { flushPostHogLogs, getPostHogLogger, SeverityNumber } from '@/lib/posthog-logger';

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

  const startedAt = Date.now();
  const shopData = await fetchShopDataFromSheet(identifier);

  getPostHogLogger()?.emit({
    body: 'Shop data fetched from sheet',
    severityNumber: SeverityNumber.INFO,
    attributes: {
      endpoint: '/api/shop',
      duration_ms: Date.now() - startedAt,
      shop_domain: shopData.profile.domain,
      shop_tab: shopData.profile.tabName,
      shop_source: shopData.source,
      link_count: shopData.channels.length,
    },
  });
  after(flushPostHogLogs);

  return NextResponse.json(shopData, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
