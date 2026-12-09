// Cloudflare Pages Function: POST /api/contact
// Receives the portfolio contact form, validates it, and sends it via Resend.

import { Resend } from 'resend';

export async function onRequestPost(context) {
    const { request, env } = context;

    if (!request.headers.get('content-type')?.includes('application/json')) {
        return json({ error: 'Invalid content type' }, 400);
    }

    let body;

    try {
        body = await request.json();
    } catch {
        return json({ error: 'Invalid request body' }, 400);
    }

    const { fullName, email, message, website } = body;

    // Honeypot: a real user leaves this empty. If it is filled, pretend the
    // request succeeded but drop it, so bots can't tell they were rejected.
    if (website) {
        return json({ ok: true }, 200);
    }

    if (
        typeof fullName !== 'string' ||
        typeof email !== 'string' ||
        typeof message !== 'string' ||
        !fullName.trim() ||
        !email.trim() ||
        !message.trim()
    ) {
        return json({ error: 'Missing required fields' }, 400);
    }

    const resend = new Resend(env.RESEND_API_KEY);

    try {
        const { data, error } = await resend.emails.send({
            from: env.FROM_EMAIL,
            to: env.TO_EMAIL,
            replyTo: email,
            subject: `New message from ${fullName}`,
            text: `From: ${fullName} (${email})\n\n${message}`
        });

        if (error) {
            console.error('Resend error:', error);
            return json({ error: 'Failed to send message' }, 500);
        }

        return json({ ok: true, id: data?.id }, 200);
    } catch (err) {
        console.error('Resend exception:', err);
        return json({ error: 'Failed to send message' }, 502);
    }
}

function json(payload, status) {
    return new Response(JSON.stringify(payload), {
        status,
        headers: { 'Content-Type': 'application/json' }
    });
}
