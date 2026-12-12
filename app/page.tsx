import { MintifyHubClient } from "@/components/MintifyHubClient";
import {
  fetchShopDataFromSheet,
  resolveShopIdentifier,
} from "@/lib/google-sheets";
import { buildShopJsonLd, buildShopMetadata } from "@/lib/shop-seo";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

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

async function extractLegacyId(
  searchParams: HomePageProps["searchParams"],
): Promise<string | null> {
  const resolvedParams = await searchParams;
  const raw =
    firstParam(resolvedParams.id) ||
    firstParam(resolvedParams.gid) ||
    firstParam(resolvedParams.shop);
  const trimmed = raw?.trim();
  return trimmed ? trimmed : null;
}

async function loadHomeShopContext(
  searchParams: HomePageProps["searchParams"],
) {
  const rawId = await extractLegacyId(searchParams);
  const reqHeaders = await headers();
  const hostHeader =
    reqHeaders.get("x-forwarded-host") || reqHeaders.get("host");

  const identifier = resolveShopIdentifier({
    idParam: rawId,
    hostHeader,
  });

  const shopData = await fetchShopDataFromSheet(identifier);
  const canonicalPath = rawId ? `/${encodeURIComponent(rawId)}` : "/";

  return { shopData, canonicalPath, rawId };
}

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const { shopData, canonicalPath } = await loadHomeShopContext(searchParams);
  return buildShopMetadata(shopData, canonicalPath);
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const rawId = await extractLegacyId(searchParams);
  if (rawId) {
    const validated = resolveShopIdentifier({ idParam: rawId });
    const safeSegment = validated.gid || validated.tabName;
    if (safeSegment) {
      redirect(`/${encodeURIComponent(safeSegment)}`);
    }
  }

  const { shopData, canonicalPath } = await loadHomeShopContext(searchParams);
  const safeJsonLd = buildShopJsonLd(shopData, canonicalPath);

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
