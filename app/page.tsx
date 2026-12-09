import React from 'react';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { MintifyHubClient } from '@/components/MintifyHubClient';
import { fetchShopDataFromSheet, resolveShopIdentifier } from '@/lib/google-sheets';
import { buildShopJsonLd, buildShopMetadata } from '@/lib/shop-seo';

interface HomePageProps {
  searchParams: Promise<{
    id?: string | string[];
    shop?: string | string[];
    gid?: string | string[];
  }>;
}

function firstParam(val?: string | string[]): string | undefined {
  return Array.isArray(val) ? val[0] : val;
}

async function loadHomeShopData(searchParams: HomePageProps['searchParams']) {
  const resolvedParams = await searchParams;
  const rawId =
    firstParam(resolvedParams.id) ||
    firstParam(resolvedParams.gid) ||
    firstParam(resolvedParams.shop);
  const reqHeaders = await headers();
  const hostHeader = reqHeaders.get('x-forwarded-host') || reqHeaders.get('host');

  const identifier = resolveShopIdentifier({
    idParam: rawId,
    hostHeader,
  });

  return fetchShopDataFromSheet(identifier);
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
