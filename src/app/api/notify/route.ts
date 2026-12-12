import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { title, body, type, bookingId } = await req.json();

    if (!title || !body) {
      return NextResponse.json({ error: 'Missing title or body' }, { status: 400 });
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      // Gracefully skip if Telegram env vars are not configured yet
      return NextResponse.json({
        ok: true,
        telegramSent: false,
        reason: 'TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not configured',
      });
    }

    const text = [
      `📸 *PicMe Notification*`,
      `*${title}*`,
      body,
      type ? `ประเภท: \`${type}\`` : null,
      bookingId ? `รหัสคิว: \`${bookingId}\`` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'Markdown',
      }),
    });

    if (!tgRes.ok) {
      const errText = await tgRes.text();
      console.error('Telegram API error:', errText);
      return NextResponse.json({ ok: false, telegramSent: false, error: errText }, { status: 502 });
    }

    return NextResponse.json({ ok: true, telegramSent: true });
  } catch (error) {
    console.error('Notify API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
