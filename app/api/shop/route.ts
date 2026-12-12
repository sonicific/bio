import { after, NextRequest, NextResponse } from 'next/server';
import { fetchShopDataFromSheet, resolveShopIdentifier } from '@/lib/google-sheets';
import { flushPostHogLogs, getPostHogLogger, SeverityNumber } from '@/lib/posthog-logger';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit({
    namespace: 'shop-api',
    key: ip,
    limit: 120,
    windowMs: 60_000,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(limit.retryAfterSec),
          'Cache-Control': 'private, no-store',
        },
      }
    );
  }

  const idParam =
    req.nextUrl.searchParams.get('id') ||
    req.nextUrl.searchParams.get('gid') ||
    req.nextUrl.searchParams.get('tab') ||
    req.nextUrl.searchParams.get('shop');
  // Use the authoritative Host header to avoid spoofed X-Forwarded-Host cache poisoning
  const hostHeader = req.headers.get('host');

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
      Vary: 'Host',
    },
  });
}
