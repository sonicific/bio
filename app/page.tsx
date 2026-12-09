import React from 'react';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { MintifyHubClient } from '@/components/MintifyHubClient';
import { fetchShopDataFromSheet, resolveShopTab } from '@/lib/google-sheets';
import { buildShopJsonLd, buildShopMetadata } from '@/lib/shop-seo';

interface HomePageProps {
  searchParams: Promise<{ shop?: string | string[] }>;
}

async function loadHomeShopData(searchParams: Promise<{ shop?: string | string[] }>) {
  const resolvedParams = await searchParams;
  const rawQueryShop = Array.isArray(resolvedParams.shop)
    ? resolvedParams.shop[0]
    : resolvedParams.shop;
  const reqHeaders = await headers();
  const hostHeader = reqHeaders.get('x-forwarded-host') || reqHeaders.get('host');

  const tabName = resolveShopTab({
    queryShop: rawQueryShop,
    hostHeader,
  });

  return fetchShopDataFromSheet(tabName);
}

export async function generateMetadata({ searchParams }: HomePageProps): Promise<Metadata> {
  const shopData = await loadHomeShopData(searchParams);
  return buildShopMetadata(shopData, '/');
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const shopData = await loadHomeShopData(searchParams);
  const safeJsonLd = buildShopJsonLd(shopData);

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
