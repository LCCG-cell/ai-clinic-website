// Cloudflare Pages Function (runs on Cloudflare Workers): POST /api/contact
//
// 1. Emails the enquiry to the business (CONTACT_TO, default hello@computerclinic.nz)
// 2. Emails a confirmation to the customer
// Emails are sent through Resend (https://resend.com).
//
// Variables (Cloudflare Pages → Settings → Variables and Secrets, or .dev.vars locally):
//   RESEND_API_KEY  (secret)  your Resend API key
//   CONTACT_FROM              sender on a domain verified in Resend, e.g. "AI Clinic <hello@aiclinic.nz>"
//   CONTACT_TO     (optional) where enquiries go. Defaults to hello@computerclinic.nz
//   EMAIL_MODE     (optional) set to "log" to print emails to the console instead of sending (local testing)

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

async function send(env, email) {
  if (env.EMAIL_MODE === 'log') {
    console.log(`\n── EMAIL (log mode, not sent) ──\nTo: ${email.to.join(', ')}\nSubject: ${email.subject}\nReply-To: ${email.reply_to}\n`);
    return true;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.CONTACT_FROM, ...email }),
  });
  if (!res.ok) console.error('Resend error', res.status, await res.text());
  return res.ok;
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
  if (env.EMAIL_MODE !== 'log' && (!env.RESEND_API_KEY || !env.CONTACT_FROM)) {
    return json({ error: 'Contact form is not configured yet.' }, 503);
  }
  const to = env.CONTACT_TO || DEFAULT_TO;

  // 1. Notify the business
  const notified = await send(env, {
    to: [to],
    reply_to: data.email,
    subject: `Consultation request: ${data.name}${data.company ? ` (${data.company})` : ''}`,
    html: shell(`<h2 style="margin:0 0 12px;font-size:20px">New consultation request</h2>${table(data)}`),
  });
  if (!notified) return json({ error: 'Email service error' }, 502);

  // 2. Confirm to the customer (a failure here shouldn't fail the request)
  await send(env, {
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
}
