import { NextRequest, NextResponse } from "next/server";

const TAB_NAME_REGEX = /^[a-zA-Z0-9._\-\s]{1,80}$/;
const NUMERIC_GID_REGEX = /^[0-9]{1,20}$/;

const BLOCKED_EXTENSION_REGEX =
  /\.(?:php\d?|phtml|asp|aspx|jsp|cgi|pl|py|sh|bat|exe|dll|sql|bak|old|orig|swp|tmp|log|ini|conf|cfg|yml|yaml|toml|env|zip|tar|gz|tgz|rar|7z|xml|json|map|txt|ico|png|jpe?g|gif|webp|avif|svg|css|js|mjs|woff2?|ttf|eot)$/i;

const KNOWN_SCANNER_SEGMENTS = new Set([
  "wp-login",
  "wp-admin",
  "wp-content",
  "wp-includes",
  "wp-config",
  "wp-json",
  "xmlrpc",
  "phpmyadmin",
  "pma",
  "myadmin",
  "adminer",
  "cgi-bin",
  "server-status",
  "server-info",
  "actuator",
  "graphql",
  "swagger",
  "openapi",
  "debug",
  "console",
  "shell",
  "eval-stdin",
  "boaform",
  "autodiscover",
  "owa",
  "ecp",
  "vendor",
  "node_modules",
  "config",
  "backup",
  "backups",
  "db",
  "database",
  "admin",
  "administrator",
  "login",
  "signin",
  "register",
]);

function countAlphaDigitTransitions(value: string): number {
  let transitions = 0;
  let prevKind: "alpha" | "digit" | "other" = "other";

  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    const isAlpha =
      (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
    const isDigit = code >= 48 && code <= 57;
    const kind = isAlpha ? "alpha" : isDigit ? "digit" : "other";

    if (
      (prevKind === "alpha" && kind === "digit") ||
      (prevKind === "digit" && kind === "alpha")
    ) {
      transitions++;
    }
    if (kind !== "other") {
      prevKind = kind;
    }
  }

  return transitions;
}

function isSuspiciousShopSegment(rawSegment: string): boolean {
  let decoded = rawSegment;
  try {
    decoded = decodeURIComponent(rawSegment);
  } catch {
    return true;
  }

  const trimmed = decoded.trim();
  if (!trimmed || trimmed.length > 80) return true;

  // Dotfiles, path traversal, or control characters
  if (
    trimmed.startsWith(".") ||
    trimmed.includes("..") ||
    trimmed.includes("/") ||
    trimmed.includes("\\") ||
    /[\x00-\x1f\x7f]/.test(trimmed)
  ) {
    return true;
  }

  // Known static/script/config file extensions
  if (BLOCKED_EXTENSION_REGEX.test(trimmed)) {
    return true;
  }

  // Known CMS / exploit scanner probe names
  const lower = trimmed.toLowerCase();
  if (KNOWN_SCANNER_SEGMENTS.has(lower)) {
    return true;
  }

  // Must match valid Google Sheet tab name / gid character set
  if (!TAB_NAME_REGEX.test(trimmed)) {
    return true;
  }

  // Valid numeric Google Sheet gid (e.g. 0, 1667844547)
  if (NUMERIC_GID_REGEX.test(trimmed)) {
    return false;
  }

  // Reject IP/version-like dotted spam paths (e.g. "che-103.359.685", "1.2.3.4")
  if (trimmed.includes(".")) {
    const parts = trimmed.split(".");
    const lastPart = parts[parts.length - 1] || "";
    if (/^[0-9]+$/.test(lastPart)) {
      return true;
    }
    if (parts.length >= 3 && parts.some((p) => /^[0-9]+$/.test(p))) {
      return true;
    }
  }

  // Reject high-entropy random scanner tokens (e.g. "ijniwcvypp2_zjf3p3k94miml_umt2poxarjsd9pk1u")
  const hasSpaces = /\s/.test(trimmed);
  const hasDots = trimmed.includes(".");
  if (!hasSpaces && !hasDots) {
    if (trimmed.length >= 32) {
      return true;
    }
    if (trimmed.length >= 20 && countAlphaDigitTransitions(trimmed) >= 4) {
      return true;
    }
    if (
      trimmed.length >= 24 &&
      trimmed.includes("_") &&
      /[a-z]/i.test(trimmed) &&
      /[0-9]/.test(trimmed)
    ) {
      return true;
    }
  }

  return false;
}

function blockedNotFoundResponse(): NextResponse {
  return new NextResponse("Not Found", {
    status: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const segments = pathname.split("/").filter(Boolean);

  // Only single-segment /[shop] routes exist under root; multi-segment unknown paths are always 404
  if (segments.length !== 1) {
    return blockedNotFoundResponse();
  }

  if (isSuspiciousShopSegment(segments[0])) {
    return blockedNotFoundResponse();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals, API/ingest routes, /analytics, root "/", metadata endpoints, public banner, and .well-known
    "/((?!_next/|api/|ingest/|analytics(?:/|$)|robots\\.txt$|sitemap\\.xml$|manifest\\.webmanifest$|icon\\.svg$|banner\\.png$|apple-icon|opengraph-image|favicon\\.ico$|\\.well-known/).+)",
  ],
};
