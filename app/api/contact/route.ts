import { after, NextRequest, NextResponse } from 'next/server';
import { CONTACT_EMAIL } from '@/lib/mintify-data';
import { flushPostHogLogs, getPostHogLogger, SeverityNumber } from '@/lib/posthog-logger';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16_384;

const ALLOWED_TOPICS = new Set([
  'Brand Partnership',
  'Affiliate Collaboration',
  'Dropship Supply',
  'General Inquiry',
]);

// Emits a PII-free line to PostHog Logs and flushes after the response is sent.
function logContact(
  severityNumber: SeverityNumber,
  body: string,
  attributes: Record<string, string | number>
) {
  getPostHogLogger()?.emit({
    body,
    severityNumber,
    attributes: { endpoint: '/api/contact', ...attributes },
  });
  after(flushPostHogLogs);
}

function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  const host = (req.headers.get('x-forwarded-host') || req.headers.get('host') || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  if (!host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return NextResponse.json(
      { error: 'Invalid request origin.' },
      { status: 403 }
    );
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit({
    namespace: 'contact-api',
    key: ip,
    limit: 5,
    windowMs: 10 * 60_000,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many inquiries sent recently. Please try again later.' },
      {
        status: 429,
        headers: { 'Retry-After': String(limit.retryAfterSec) },
      }
    );
  }

  const contentLength = Number(req.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: 'Request payload is too large.' },
      { status: 413 }
    );
  }

  try {
    const rawText = await req.text();
    if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    const body = JSON.parse(rawText) as Record<string, unknown>;

    // Silently discard automated bot submissions that fill the hidden honeypot field
    if (typeof body?.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: `MS-${Date.now().toString(36).toUpperCase()}`,
        receivedAt: new Date().toISOString(),
      });
    }

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const topic = typeof body?.topic === 'string' ? body.topic.trim() : 'Brand Partnership';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const shopDomain = typeof body?.shopDomain === 'string' ? body.shopDomain.trim().slice(0, 120) : 'unknown';
    const shopTab = typeof body?.shopTab === 'string' ? body.shopTab.trim().slice(0, 120) : 'unknown';

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: 'Please enter your name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!ALLOWED_TOPICS.has(topic)) {
      return NextResponse.json(
        { error: 'Please select a valid inquiry topic.' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        { error: 'Please write a brief message (at least 10 characters).' },
        { status: 400 }
      );
    }

    const referenceId = `MS-${Date.now().toString(36).toUpperCase()}`;
    logContact(SeverityNumber.INFO, 'Contact inquiry accepted', {
      topic,
      reference_id: referenceId,
      message_length: message.length,
      shop_domain: shopDomain,
      shop_tab: shopTab,
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      summary: {
        name,
        email,
        topic,
      },
    });
  } catch {
    logContact(SeverityNumber.ERROR, 'Contact inquiry failed to process', { reason: 'unparseable_request' });
    return NextResponse.json(
      { error: `Unable to process inquiry right now. Please email ${CONTACT_EMAIL} directly.` },
      { status: 400 }
    );
  }
}
