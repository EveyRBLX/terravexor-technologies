// Netlify invokes this event function for verified form submissions only.
// Handles the support form and the general contact form with branded emails.
const supportForm = '6b18c451dad491f604b30b1e';

// Per-form wording. Both forms share the same fields: name, email, topic, message.
const forms = {
  support: {
    kicker: 'SUPPORT', title: 'New support request', subject: 'New support request',
    topicLabel: 'Topic', messageLabel: 'Message', page: 'https://terravexor.com/support/', pageName: 'Terravexor support form',
    receipt: {
      title: 'We received your support request',
      intro: 'Thanks for contacting Terravexor. Your message has reached our support team.',
      label: 'Request reference'
    }
  },
  contact: {
    kicker: 'CONTACT', title: 'New contact inquiry', subject: 'New contact inquiry',
    topicLabel: 'Interested in', messageLabel: 'Requirements', page: 'https://terravexor.com/contact/', pageName: 'Terravexor contact form',
    receipt: {
      title: 'We received your message',
      intro: 'Thanks for reaching out to Terravexor. Your message has reached our team and we’ll follow up by email.',
      label: 'Inquiry reference'
    }
  }
};
const inbox = 'support@terravexor.com';
const clean = (value, limit) => String(value ?? '').trim().slice(0, limit);
const escape = value => value.replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);

const from = 'Terravexor Support <no-reply@support.terravexor.com>';

function layout(title, kicker, section, body, footer) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title>
<style>@media screen and (max-width:480px) {
  .section { padding:20px 18px !important }
  h1 { font-size:23px !important }
  .details th,.details td { display:block !important; width:auto !important }
  .details td { padding-top:0 !important }
}</style></head>
<body style="margin:0;padding:0;background:#eaf1f8">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#eaf1f8" style="background:#eaf1f8;font-family:Arial,sans-serif">
<tr><td align="center" style="padding:24px 12px">
<!--[if mso]><table role="presentation" width="580" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:580px;table-layout:fixed;background:#ffffff;text-align:left;overflow-wrap:anywhere;word-wrap:break-word">
<tr><td class="section" bgcolor="#153a5b" style="background:#153a5b;padding:26px 30px;color:#ffffff">
  <img src="https://terravexor.com/images/tvx_logo_white.png" alt="Terravexor Technologies" width="210" style="display:block;max-width:100%;height:auto;color:#ffffff">
  <p style="color:#d5eaff;margin:16px 0 0;font-size:13px;line-height:1.5;letter-spacing:1px">${kicker} &nbsp; / &nbsp; ${section}</p>
</td></tr>
<tr><td class="section" style="padding:28px 30px;color:#112c43">
  <h1 style="font-size:27px;line-height:1.25;margin:0 0 18px">${escape(title)}</h1>
  ${body}
</td></tr>
<tr><td class="section" bgcolor="#e6edf5" style="background:#e6edf5;padding:20px 30px;color:#334c62;font-size:13px;line-height:1.6">
  <p style="margin:0 0 8px">${footer}</p>
  <p style="margin:0">&copy; ${new Date().getUTCFullYear()} Terravexor Technologies. All rights reserved.</p>
</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
}

function inboxMessage(kind, data, reference) {
  const f = forms[kind];
  const name = clean(data.name, 100) || 'Name not provided';
  const address = clean(data.email, 150);
  const topic = clean(data.topic, 140).replace(/[\r\n\t]+/g, ' ') || 'General inquiry';
  const message = clean(data.message, 4000) || 'No message provided.';
  // A malformed address must not suppress the support notification or add recipients.
  const reply = data.email === address && !address.includes('..') && /^[a-z0-9._+'%-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(address) ? address : null;
  const subject = `[${reference}] ${f.subject} — ${topic}`;
  const text = [subject, '', `Name: ${name}`, `Work email: ${address}`, '', message,
    '', `Submitted through the ${f.pageName}.`].join('\n');

  const body = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#eef5fb" style="table-layout:fixed;background:#eef5fb;border:1px solid #d4e3ef">
    <tr><td style="padding:16px 18px">
      <table class="details" aria-label="Request details" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;color:#153a5b;font-size:14px;line-height:1.6">
        <tr><th scope="row" align="left" valign="top" width="100">Reference</th><td>${reference}</td></tr>
        <tr><th scope="row" align="left" valign="top" style="padding-top:8px">${f.topicLabel}</th><td style="padding-top:8px">${escape(topic)}</td></tr>
        <tr><th scope="row" align="left" valign="top" style="padding-top:8px">Name</th><td style="padding-top:8px">${escape(name)}</td></tr>
        <tr><th scope="row" align="left" valign="top" style="padding-top:8px">Work email</th><td style="padding-top:8px">${reply ? `<a style="color:#1768a6" href="mailto:${escape(reply)}">${escape(reply)}</a>` : escape(address) || 'Not provided'}</td></tr>
      </table>
    </td></tr>
  </table>
  <h2 style="margin:22px 0 6px;font-size:17px">${f.messageLabel}</h2>
  <p style="margin:0;font-size:15px;line-height:1.6">${escape(message).replace(/\r\n?|\n/g, '<br>')}</p>
  ${reply ? `<p style="margin:22px 0 0"><a href="mailto:${escape(reply)}" style="display:inline-block;background:#153a5b;border:12px solid #153a5b;border-left-width:20px;border-right-width:20px;border-radius:6px;color:#ffffff;text-decoration:none;font-size:15px;line-height:21px;font-weight:bold">${kind === 'contact' ? 'Reply to sender' : 'Reply to requester'}</a></p>` : ''}`;
  const footer = `Submitted through the <a href="${f.page}" style="color:#1768a6">${f.pageName}</a>. ${reply ? `Replies go directly to the ${kind === 'contact' ? 'sender' : 'requester'}.` : 'Check the email address before replying.'}`;
  return {
    from, to: [inbox], ...(reply ? { reply_to: reply } : {}),
    subject, text, html: layout(f.title, f.kicker, 'WEBSITE', body, footer)
  };
}

// Do not echo untrusted form fields into a message to an unverified address.
function confirmation(kind, address, reference) {
  const f = forms[kind];
  const title = f.receipt.title;
  const intro = f.receipt.intro;
  const next = 'To add more details, reply to this email and keep the reference in the subject.';
  const warning = 'Please leave out passwords, access tokens, and other sensitive information.';
  const footer = 'If you didn’t submit this request, you can ignore this email.';
  const body = `<p style="margin:0 0 20px;font-size:15px;line-height:1.6">${intro}</p>
    <div style="background:#eef5fb;border:1px solid #d4e3ef;color:#153a5b;padding:16px;text-align:center">
      <p style="margin:0 0 6px;font-size:13px">${f.receipt.label}</p>
      <strong style="font:700 21px monospace;letter-spacing:1px">${reference}</strong>
    </div>
    <p style="margin:20px 0 12px;font-size:15px;line-height:1.6">${next}</p>
    <p style="margin:0;font-size:14px;line-height:1.6;color:#334c62">${warning}</p>`;
  return {
    from, to: [address], reply_to: inbox, subject: `[${reference}] ${title}`,
    text: [intro, `${f.receipt.label}: ${reference}`, next, warning, footer].join('\n\n'),
    html: layout(title, f.kicker, 'CONFIRMATION', body, footer)
  };
}

async function send(key, id, email) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json', Authorization: `Bearer ${key}`,
      'Idempotency-Key': id
    },
    body: JSON.stringify(email),
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error(`Support email ${id} failed (HTTP ${response.status})`);
}

export default async function handler(request) {
  const { payload } = await request.json();
  const kind = payload?.form_id === supportForm || payload?.form_name === 'terravexor-support' ? 'support'
    : payload?.form_name === 'terravexor-contact' ? 'contact' : null;
  if (!kind) return;
  const key = Netlify.env.get('SUPPORT_MAIL_KEY');
  if (!key || !payload.id || !payload.data) throw new Error('Missing support email settings or submission');
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload.id));
  const reference = 'TVX-' + Buffer.from(digest).toString('hex').slice(0, 10).toUpperCase();
  const notification = inboxMessage(kind, payload.data, reference);
  // Send to the group first. Separate keys prevent duplicate notifications on retries.
  await send(key, `${kind}-${payload.id}`, notification);
  const address = notification.reply_to;
  if (address && address.toLowerCase() !== inbox && address.toLowerCase() !== 'no-reply@support.terravexor.com') {
    await send(key, `receipt-${payload.id}`, confirmation(kind, address, reference));
  }
}
