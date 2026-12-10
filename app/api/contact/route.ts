import { after, NextRequest, NextResponse } from 'next/server';
import { flushPostHogLogs, getPostHogLogger, SeverityNumber } from '@/lib/posthog-logger';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const topic = typeof body?.topic === 'string' ? body.topic.trim() : 'Brand Partnership';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const shopDomain = typeof body?.shopDomain === 'string' ? body.shopDomain.trim().slice(0, 120) : 'unknown';
    const shopTab = typeof body?.shopTab === 'string' ? body.shopTab.trim().slice(0, 120) : 'unknown';

    if (name.length < 2 || name.length > 100) {
      logContact(SeverityNumber.WARN, 'Contact inquiry rejected', {
        reason: 'invalid_name',
        shop_domain: shopDomain,
      });
      return NextResponse.json(
        { error: 'Please enter your name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      logContact(SeverityNumber.WARN, 'Contact inquiry rejected', {
        reason: 'invalid_email',
        shop_domain: shopDomain,
      });
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!ALLOWED_TOPICS.has(topic)) {
      logContact(SeverityNumber.WARN, 'Contact inquiry rejected', {
        reason: 'invalid_topic',
        shop_domain: shopDomain,
      });
      return NextResponse.json(
        { error: 'Please select a valid inquiry topic.' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      logContact(SeverityNumber.WARN, 'Contact inquiry rejected', {
        reason: 'invalid_message_length',
        shop_domain: shopDomain,
      });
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
      { error: 'Unable to process inquiry right now. Please email hello@mintifystore.com directly.' },
      { status: 400 }
    );
  }
}
