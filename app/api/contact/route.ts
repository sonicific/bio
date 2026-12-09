import { NextRequest, NextResponse } from 'next/server';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_TOPICS = new Set([
  'Brand Partnership',
  'Affiliate Collaboration',
  'Dropship Supply',
  'General Inquiry',
]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const topic = typeof body?.topic === 'string' ? body.topic.trim() : 'Brand Partnership';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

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
    return NextResponse.json(
      { error: 'Unable to process inquiry right now. Please email hello@mintifystore.com directly.' },
      { status: 400 }
    );
  }
}
