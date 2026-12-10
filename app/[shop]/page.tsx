import React from 'react';
import type { Metadata } from 'next';
import { MintifyHubClient } from '@/components/MintifyHubClient';
import { fetchShopDataFromSheet, resolveShopIdentifier } from '@/lib/google-sheets';
import { buildShopJsonLd, buildShopMetadata } from '@/lib/shop-seo';

interface ShopRoutePageProps {
  params: Promise<{ shop: string }>;
}

async function loadShopByParam(params: Promise<{ shop: string }>) {
  const { shop } = await params;
  let decodedShop = shop || '';
  try {
    decodedShop = decodeURIComponent(decodedShop);
  } catch {
    // Keep raw segment if percent-encoding is malformed
  }
  const identifier = resolveShopIdentifier({ idParam: decodedShop });
  return fetchShopDataFromSheet(identifier);
}

export async function generateMetadata({ params }: ShopRoutePageProps): Promise<Metadata> {
  const { shop } = await params;
  const shopData = await loadShopByParam(params);
  return buildShopMetadata(shopData, `/${encodeURIComponent(shop)}`);
}

export default async function ShopPage({ params }: ShopRoutePageProps) {
  const { shop } = await params;
  const shopData = await loadShopByParam(params);
  const safeJsonLd = buildShopJsonLd(shopData, `/${encodeURIComponent(shop)}`);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />
      <MintifyHubClient shopData={shopData} />
    </>
  );
}
