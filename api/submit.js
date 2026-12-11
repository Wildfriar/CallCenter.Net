/**
 * /api/submit — Receives Get-a-Quote, Partner, Careers and Contact form submissions.
 *
 * Operating modes:
 *   - Always logs the submission to Vercel function logs so nothing is ever lost.
 *   - If RESEND_API_KEY is set, emails MAIL_TO (default hello@callconnect.net)
 *     from MAIL_FROM (default onboarding@resend.dev) via the Resend API.
 *   - If SLACK_WEBHOOK_URL is set, posts a formatted summary to that Slack channel.
 */

export const config = { runtime: 'edge' };

const esc = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function format(body) {
  const type = body.formType || 'unknown';
  const lines = Object.entries(body)
    .filter(([k]) => k !== 'formType')
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
    .join('\n');
  return { subject: `[CallConnect] ${type} submission`, text: lines, type };
}

async function sendEmail(formatted) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { skipped: 'no RESEND_API_KEY' };
  const to = process.env.MAIL_TO || 'hello@callconnect.net';
  const from = process.env.MAIL_FROM || 'onboarding@resend.dev';
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      subject: formatted.subject,
      text: formatted.text,
      html: `<pre style="font:14px/1.6 system-ui,sans-serif">${esc(formatted.text)}</pre>`,
    }),
  });
  if (!r.ok) return { error: `resend ${r.status}` };
  return { sent: true };
}

async function postSlack(formatted) {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return { skipped: 'no SLACK_WEBHOOK_URL' };
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: `*${formatted.subject}*\n\`\`\`${formatted.text}\`\`\`` }),
  });
  if (!r.ok) return { error: `slack ${r.status}` };
  return { posted: true };
}

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  let body = {};
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'invalid json' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const email = body.em || body.email;
  if (!email) {
    return new Response(JSON.stringify({ error: 'email required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const formatted = format(body);
  console.log('[submit]', new Date().toISOString(), formatted.type, formatted.text.replace(/\n/g, ' | '));
  const [mail, slack] = await Promise.allSettled([sendEmail(formatted), postSlack(formatted)]);
  return new Response(
    JSON.stringify({
      ok: true,
      email: mail.status === 'fulfilled' ? mail.value : { error: String(mail.reason) },
      slack: slack.status === 'fulfilled' ? slack.value : { error: String(slack.reason) },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}
