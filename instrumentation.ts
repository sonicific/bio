// Next.js calls onRequestError when a Server Component, Route Handler or Server Action throws.
export async function onRequestError(
  err: unknown,
  request: { path: string; method: string },
  context: { routerKind: string; routePath: string; routeType: string },
) {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { getPostHogServer } = await import("./lib/posthog-server");
  const posthog = getPostHogServer();
  if (!posthog) return;

  // Link the error to the browser user/session when the PostHog cookie is available
  let distinctId: string | undefined;
  try {
    const { cookies } = await import("next/headers");
    const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
    const raw = token ? (await cookies()).get(`ph_${token}_posthog`)?.value : undefined;
    if (raw) {
      const parsed = JSON.parse(decodeURIComponent(raw)) as {
        distinct_id?: unknown;
      };
      if (
        typeof parsed?.distinct_id === "string" &&
        parsed.distinct_id.trim().length > 0 &&
        parsed.distinct_id.length <= 200
      ) {
        distinctId = parsed.distinct_id;
      }
    }
  } catch {
    // cookies() is unavailable outside a request scope; fall back to an anonymous id
  }

  posthog.captureException(err, {
    distinctId,
    properties: {
      path: request.path,
      method: request.method,
      route_path: context.routePath,
      route_type: context.routeType,
      router_kind: context.routerKind,
    },
  });
  await posthog.flush().catch(() => {});
}
