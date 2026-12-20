import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { personal } from '@/data/personal';

// Contact form → e-mail.
//
// Messages are delivered to CONTACT_TO (default: the address in src/data/personal.ts)
// through the SMTP account of that mailbox. Required secrets (see .env.example):
//   RESEND_API_KEY (+ optional RESEND_FROM)          — preferred: plain HTTPS, works on Cloudflare Workers
//   or SMTP_HOST, SMTP_USER, SMTP_PASS (+ SMTP_PORT) — classic mailbox SMTP
//   optional CONTACT_TO
// Without them the route answers 503 and the form falls back to the visitor's own
// e-mail app (mailto:), so a message can always be sent.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str: string) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Header values must stay on one line.
const oneLine = (value: unknown, max: number) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export async function POST(req: Request) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const name = oneLine(body.name, 120);
    const email = oneLine(body.email, 200);
    const subject = oneLine(body.subject, 200) || 'Bez předmětu';
    const message = String(body.message ?? '').trim().slice(0, 5000);

    if (!name || !message || !EMAIL_RE.test(email)) {
        return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 });
    }

    const to = process.env.CONTACT_TO || personal.email;
    const subjectLine = `Nová zpráva z webu: ${subject}`;
    const text = `Jméno: ${name}\nE-mail: ${email}\n\n${message}`;
    const html = `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
                    <h3 style="color: #333;">Nová zpráva z kontaktního formuláře</h3>
                    <p><strong>Jméno: </strong> ${escapeHtml(name)}</p>
                    <p><strong>E-mail: </strong> ${escapeHtml(email)}</p>
                    <p><strong>Předmět: </strong> ${escapeHtml(subject)}</p>
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
                    <p style="white-space: pre-wrap; color: #555;">${escapeHtml(message)}</p>
                </div>
            `;

    // Resend (HTTPS API). Cloudflare Workers cannot keep a raw SMTP connection reliably,
    // so this is the path used in production.
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && to) {
        const from = process.env.RESEND_FROM || 'Web matejjostak.cz <web@matejjostak.cz>';
        try {
            const res = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ from, to: [to], reply_to: `${name.replace(/"/g, '')} <${email}>`, subject: subjectLine, text, html }),
            });
            if (!res.ok) {
                console.error('Contact form: Resend error', res.status, await res.text());
                return NextResponse.json({ error: 'send_failed' }, { status: 502 });
            }
            return NextResponse.json({ message: 'sent' }, { status: 200 });
        } catch (error) {
            console.error('Contact form: Resend request failed', error);
            return NextResponse.json({ error: 'send_failed' }, { status: 502 });
        }
    }

    const host = process.env.SMTP_HOST;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !user || !pass || !to) {
        console.error('Contact form: e-mail is not configured (RESEND_API_KEY or SMTP_HOST / SMTP_USER / SMTP_PASS).');
        return NextResponse.json({ error: 'not_configured' }, { status: 503 });
    }

    const port = Number(process.env.SMTP_PORT || 465);

    try {
        const transporter = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: { user, pass },
        });

        await transporter.sendMail({
            from: `"${name.replace(/"/g, '')} (web)" <${user}>`,
            to,
            replyTo: `"${name.replace(/"/g, '')}" <${email}>`, // "Reply" goes straight to the visitor
            subject: subjectLine,
            text,
            html,
        });

        return NextResponse.json({ message: 'sent' }, { status: 200 });
    } catch (error) {
        console.error('Contact form: sending failed', error);
        return NextResponse.json({ error: 'send_failed' }, { status: 502 });
    }
}
