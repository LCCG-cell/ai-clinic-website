// Cloudflare Pages Function (runs on Cloudflare Workers): POST /api/contact
//
// 1. Emails the enquiry to the business (CONTACT_TO, default hello@computerclinic.nz)
// 2. Emails a confirmation to the customer
//
// Two ways to send (Cloudflare Pages → Settings → Variables and Secrets, or .dev.vars locally):
//
// A) Your own mail server (SMTP), used whenever SMTP_HOST is set:
//   SMTP_HOST                 e.g. mail.example.com
//   SMTP_PORT      (optional) 587 (STARTTLS, default) or 465 (SSL/TLS). Port 25 is blocked by Cloudflare.
//   SMTP_USER                 login username (usually the full email address)
//   SMTP_PASS      (secret)   login password / app password
//   CONTACT_FROM   (optional) sender, e.g. "AI Clinic <noreply@aiclinic.nz>". Defaults to SMTP_USER.
//                             Many servers only allow sending as the logged-in mailbox.
//
// B) Resend (https://resend.com), used when SMTP_HOST is not set:
//   RESEND_API_KEY (secret)   your Resend API key
//   CONTACT_FROM              sender on a domain verified in Resend
//
// Either way:
//   CONTACT_TO     (optional) where enquiries go. Defaults to hello@computerclinic.nz
//   EMAIL_MODE     (optional) set to "log" to print emails to the console instead of sending (local testing)

import { WorkerMailer } from 'worker-mailer';

const DEFAULT_TO = 'hello@computerclinic.nz';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const LABELS = { name: 'Name', company: 'Business', email: 'Email', phone: 'Phone', interest: 'Interested in', message: 'Message' };

const table = (data) =>
  `<table cellpadding="8" style="border-collapse:collapse;font:15px/1.5 Arial,sans-serif">${Object.entries(data)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="color:#6c707a;vertical-align:top;white-space:nowrap">${LABELS[k] ?? esc(k)}</td><td style="color:#17191e">${esc(v).replace(/\n/g, '<br>')}</td></tr>`,
    )
    .join('')}</table>`;

const shell = (inner) => `<!doctype html><html><body style="margin:0;background:#f7f7f5;padding:24px">
<div style="max-width:560px;margin:0 auto;background:#fff;border-top:4px solid #c8202b;border-radius:8px;padding:28px;font:15px/1.6 Arial,sans-serif;color:#17191e">
<div style="font-weight:800;font-size:18px;letter-spacing:.02em;margin-bottom:18px"><span style="color:#c8202b">✚</span> AI CLINIC</div>
${inner}
<p style="margin-top:28px;color:#6c707a;font-size:13px">AI Clinic, a division of Computer Clinic · 4/36 Settlers Crescent, Ferrymead, Christchurch · 03 390 9192</p>
</div></body></html>`;

// "AI Clinic <noreply@aiclinic.nz>" -> { name, email }
const parseAddress = (v = '') => {
  const m = String(v).match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);
  return m ? { name: m[1].trim() || undefined, email: m[2].trim() } : { email: String(v).trim() };
};

// Plain-text version of the HTML email (helps deliverability)
const toText = (html) =>
  html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/td>\s*<td[^>]*>/gi, ': ')
    .replace(/<\/(p|h2|tr|div)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const useSmtp = (env) => Boolean(env.SMTP_HOST);
const configured = (env) =>
  env.EMAIL_MODE === 'log' ||
  (useSmtp(env) ? Boolean(env.SMTP_USER && env.SMTP_PASS) : Boolean(env.RESEND_API_KEY && env.CONTACT_FROM));

// Returns { send(email) -> boolean, close() }. For SMTP one connection is reused for both emails.
async function createSender(env) {
  if (env.EMAIL_MODE === 'log') {
    return {
      send: async (email) => {
        console.log(`\n── EMAIL (log mode, not sent) ──\nTo: ${email.to.join(', ')}\nSubject: ${email.subject}\nReply-To: ${email.reply_to}\n\n${toText(email.html)}\n`);
        return true;
      },
      close: async () => {},
    };
  }

  if (useSmtp(env)) {
    const port = Number(env.SMTP_PORT) || 587;
    const from = parseAddress(env.CONTACT_FROM || env.SMTP_USER);
    const mailer = await WorkerMailer.connect({
      host: env.SMTP_HOST,
      port,
      secure: port === 465, // 465 = TLS from the start; 587 = upgrade with STARTTLS
      startTls: port !== 465,
      credentials: { username: env.SMTP_USER, password: env.SMTP_PASS },
      authType: ['plain', 'login'],
      name: 'aiclinic.nz',
      socketTimeoutMs: 15000,
      responseTimeoutMs: 15000,
    });
    return {
      send: async (email) => {
        try {
          await mailer.send({
            from,
            to: email.to,
            reply: email.reply_to,
            subject: email.subject,
            html: email.html,
            text: toText(email.html),
          });
          return true;
        } catch (err) {
          console.error('SMTP send error:', err?.message || err);
          return false;
        }
      },
      close: async () => {
        try {
          await mailer.close();
        } catch {}
      },
    };
  }

  return {
    send: async (email) => {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
        body: JSON.stringify({ from: env.CONTACT_FROM, ...email }),
      });
      if (!res.ok) console.error('Resend error', res.status, await res.text());
      return res.ok;
    },
    close: async () => {},
  };
}

export async function onRequestPost({ request, env }) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ error: 'Invalid form submission.' }, 400);
  }
  if (form.get('website')) return json({ ok: true }); // honeypot: silently drop bots

  const field = (k, max = 200) => String(form.get(k) ?? '').trim().slice(0, max);
  const data = {
    name: field('name'),
    company: field('company'),
    email: field('email'),
    phone: field('phone', 40),
    interest: field('interest'),
    message: field('message', 5000),
  };
  if (!data.name || !data.message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
    return json({ error: 'Please fill in your name, a valid email and a message.' }, 400);
  }
  if (!configured(env)) {
    return json({ error: 'Contact form is not configured yet.' }, 503);
  }
  const to = env.CONTACT_TO || DEFAULT_TO;

  let sender;
  try {
    sender = await createSender(env);
  } catch (err) {
    console.error('SMTP connect/login error:', err?.message || err);
    return json({ error: 'Email service error' }, 502);
  }

  try {
    // 1. Notify the business
    const notified = await sender.send({
      to: [to],
      reply_to: data.email,
      subject: `Consultation request: ${data.name}${data.company ? ` (${data.company})` : ''}`,
      html: shell(`<h2 style="margin:0 0 12px;font-size:20px">New consultation request</h2>${table(data)}`),
    });
    if (!notified) return json({ error: 'Email service error' }, 502);

    // 2. Confirm to the customer (a failure here shouldn't fail the request)
    await sender.send({
      to: [data.email],
      reply_to: to,
      subject: 'We’ve received your consultation request | AI Clinic',
      html: shell(`<h2 style="margin:0 0 12px;font-size:20px">Thanks, ${esc(data.name.split(' ')[0])}.</h2>
<p>We’ve received your request and a member of our team will be in touch within one business day to arrange your consultation.</p>
<p>Here’s a copy of what you sent us:</p>${table(data)}
<p>If anything is urgent, call us on <a href="tel:+6433909192" style="color:#c8202b">03 390 9192</a> or just reply to this email.</p>
<p>Ngā mihi,<br><b>The AI Clinic team</b></p>`),
    });

    return json({ ok: true });
  } finally {
    await sender.close();
  }
}
