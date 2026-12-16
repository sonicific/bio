import { MintifyHubClient } from "@/components/MintifyHubClient";
import {
  fetchShopDataStrict,
  resolveShopIdentifier,
} from "@/lib/google-sheets";
import { buildShopJsonLd, buildShopMetadata } from "@/lib/shop-seo";
import { buildSeasonalModeInitScript } from "@/lib/theme-templates";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Enable Incremental Static Regeneration (on-demand) so shop pages are cached as HTML
// at the edge/server for 60s instead of running full dynamic SSR on every visitor.
export const revalidate = 60;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

interface ShopRoutePageProps {
  params: Promise<{ shop: string }>;
}

const IGNORED_ASSET_REGEX =
  /^\.|^favicon\.ico$|\.(?:ico|png|jpe?g|gif|webp|avif|svg|css|js|mjs|map|json|xml|txt|woff2?|ttf|eot)$/i;

function decodeShopSegment(rawShop: string): string {
  let decoded = rawShop || "";
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Keep raw segment if percent-encoding is malformed
  }
  return decoded.trim();
}

async function loadShopByParam(params: Promise<{ shop: string }>) {
  const { shop } = await params;
  const decodedShop = decodeShopSegment(shop);

  if (!decodedShop || IGNORED_ASSET_REGEX.test(decodedShop)) {
    notFound();
  }

  const identifier = resolveShopIdentifier({ idParam: decodedShop });
  if (!identifier.gid && !identifier.tabName) {
    notFound();
  }

  const shopData = await fetchShopDataStrict(identifier);
  if (!shopData) {
    notFound();
  }

  return shopData;
}

export async function generateMetadata({
  params,
}: ShopRoutePageProps): Promise<Metadata> {
  const { shop } = await params;
  const shopData = await loadShopByParam(params);
  return buildShopMetadata(
    shopData,
    `/${encodeURIComponent(decodeShopSegment(shop))}`,
  );
}

export default async function ShopPage({ params }: ShopRoutePageProps) {
  const { shop } = await params;
  const shopData = await loadShopByParam(params);
  const safeJsonLd = buildShopJsonLd(
    shopData,
    `/${encodeURIComponent(decodeShopSegment(shop))}`,
  );
  const seasonalModeScript = buildSeasonalModeInitScript(shopData.profile.theme);

  return (
    <>
      {seasonalModeScript && (
        <script dangerouslySetInnerHTML={{ __html: seasonalModeScript }} />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />
      <MintifyHubClient shopData={shopData} />
    </>
  );
}
