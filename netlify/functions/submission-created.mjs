// Netlify invokes this event function for verified form submissions only.
// Keep the public site's regular contact form on its separate Netlify notification.
const supportForm = '6b18c451dad491f604b30b1e';
const inbox = 'support@terravexor.com';
const clean = (value, limit) => String(value ?? '').trim().slice(0, limit);
const escape = value => value.replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);

function supportMessage(data) {
  const name = clean(data.name, 100) || 'Name not provided';
  const address = clean(data.email, 150);
  const topic = clean(data.topic, 140).replace(/[\r\n\t]+/g, ' ') || 'General inquiry';
  const message = clean(data.message, 4000) || 'No message provided.';
  // A malformed address must not suppress the support notification or add recipients.
  const reply = /^[a-z0-9._+'%-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(address) ? address : null;
  const subject = `New support request — ${topic}`;
  const text = [subject, '', `Name: ${name}`, `Work email: ${address}`, '', message,
    '', 'Submitted through the Terravexor support form.'].join('\n');
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>New support request</title>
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
  <p style="color:#d5eaff;margin:16px 0 0;font-size:13px;line-height:1.5;letter-spacing:1px">SUPPORT &nbsp; / &nbsp; WEBSITE</p>
</td></tr>
<tr><td class="section" style="padding:28px 30px;color:#112c43">
  <h1 style="font-size:27px;line-height:1.25;margin:0 0 18px">New support request</h1>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#eef5fb" style="table-layout:fixed;background:#eef5fb;border:1px solid #d4e3ef">
    <tr><td style="padding:16px 18px">
      <table class="details" aria-label="Request details" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;color:#153a5b;font-size:14px;line-height:1.6">
        <tr><th scope="row" align="left" valign="top" width="100">Topic</th><td>${escape(topic)}</td></tr>
        <tr><th scope="row" align="left" valign="top" style="padding-top:8px">Name</th><td style="padding-top:8px">${escape(name)}</td></tr>
        <tr><th scope="row" align="left" valign="top" style="padding-top:8px">Work email</th><td style="padding-top:8px">${reply ? `<a style="color:#1768a6" href="mailto:${escape(reply)}">${escape(reply)}</a>` : escape(address) || 'Not provided'}</td></tr>
      </table>
    </td></tr>
  </table>
  <h2 style="margin:22px 0 6px;font-size:17px">Message</h2>
  <p style="margin:0;font-size:15px;line-height:1.6">${escape(message).replace(/\r\n?|\n/g, '<br>')}</p>
  ${reply ? `<p style="margin:22px 0 0"><a href="mailto:${escape(reply)}" style="display:inline-block;background:#153a5b;border:12px solid #153a5b;border-left-width:20px;border-right-width:20px;border-radius:6px;color:#ffffff;text-decoration:none;font-size:15px;line-height:21px;font-weight:bold">Reply to requester</a></p>` : ''}
</td></tr>
<tr><td class="section" bgcolor="#e6edf5" style="background:#e6edf5;padding:20px 30px;color:#334c62;font-size:13px;line-height:1.6">
  <p style="margin:0 0 8px">Submitted through the <a href="https://terravexor.com/support/" style="color:#1768a6">Terravexor support form</a>. ${reply ? 'Replies go directly to the requester.' : 'Check the email address before replying.'}</p>
  <p style="margin:0">&copy; ${new Date().getUTCFullYear()} Terravexor Technologies. All rights reserved.</p>
</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
  return {
    from: 'Terravexor Support <support@auth.terravexor.com>', to: [inbox],
    ...(reply ? { reply_to: reply } : {}), subject, text, html
  };
}

export default async function handler(request) {
  const { payload } = await request.json();
  if (payload?.form_id !== supportForm && payload?.form_name !== 'terravexor-support') return;
  const key = Netlify.env.get('SUPPORT_RESEND_KEY');
  if (!key || !payload.id || !payload.data) throw new Error('Missing support email settings or submission');
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json', Authorization: `Bearer ${key}`,
      'Idempotency-Key': `support-${payload.id}`
    },
    body: JSON.stringify(supportMessage(payload.data)),
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error(`Support notification failed (HTTP ${response.status})`);
}
