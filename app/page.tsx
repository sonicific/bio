import { HomeGatewayClient } from "@/components/HomeGatewayClient";
import { resolveShopIdentifier } from "@/lib/google-sheets";
import { PROFILE } from "@/lib/mintify-data";
import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: `${PROFILE.name} — Official Store Link Hub`,
  description:
    "Bio Store link hub gateway. Enter a store ID or open a creator's direct bio link to view their official store links.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const rawId = await extractLegacyId(searchParams);
  if (rawId) {
    const validated = resolveShopIdentifier({ idParam: rawId });
    const safeSegment = validated.gid || validated.tabName;
    if (safeSegment) {
      redirect(`/${encodeURIComponent(safeSegment)}`);
    }
  }

  return <HomeGatewayClient />;
}
