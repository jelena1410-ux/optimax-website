import nodemailer from 'nodemailer';

const RECIPIENT = 'kontakt@optimax-consulting.eu';
const EMAIL = /^[^\s@<>(),;:\\"\[\]]+@[^\s@<>(),;:\\"\[\]]+\.[^\s@<>(),;:\\"\[\]]+$/;
const LIMIT = 4;
const WINDOW_MS = 10 * 60 * 1000;
const rate = new Map();

function configured() {
  return Boolean(process.env.OPTIMAX_SMTP_USER && process.env.OPTIMAX_SMTP_APP_PASSWORD);
}

function header(req, name) {
  const value = req.headers?.[name];
  return Array.isArray(value) ? value[0] : String(value || '');
}

function originAllowed(req) {
  const origin = header(req, 'origin');
  const host = header(req, 'host');
  if (origin === 'https://www.optimax-consulting.eu' || origin === 'https://optimax-consulting.eu') return true;
  try { return Boolean(host && new URL(origin).protocol === 'https:' && new URL(origin).host === host); }
  catch { return false; }
}

export function parseInquiry(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return null;
  if (Object.keys(body).some((key) => !['name', 'company', 'email', 'message', 'website'].includes(key))) return null;
  if (Object.values(body).some((value) => typeof value !== 'string')) return null;
  const { name = '', company = '', email = '', message = '', website = '' } = body;
  const cleaned = { name: name.trim(), company: company.trim(), email: email.trim(), message: message.trim() };
  if (website.trim() || !cleaned.name || !cleaned.message || !EMAIL.test(cleaned.email)) return null;
  if (cleaned.name.length > 120 || cleaned.company.length > 160 || cleaned.email.length > 254 || cleaned.message.length > 5000) return null;
  return cleaned;
}

// A best-effort per-instance limiter. Vercel firewall rules can add a distributed limiter if required.
function limited(req) {
  const now = Date.now();
  for (const [key, value] of rate) if (now - value.start >= WINDOW_MS) rate.delete(key);
  const ip = (header(req, 'x-vercel-forwarded-for') || header(req, 'x-forwarded-for') || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const entry = rate.get(ip) || { start: now, count: 0 };
  if (entry.count >= LIMIT) return true;
  entry.count++;
  rate.set(ip, entry);
  return false;
}

async function notify(inquiry) {
  const user = process.env.OPTIMAX_SMTP_USER.trim();
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true,
    auth: { user, pass: process.env.OPTIMAX_SMTP_APP_PASSWORD.replace(/\s/g, '') },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
  });
  const result = await transporter.sendMail({
    from: { name: 'OptiMAX Consulting – web obrazac', address: user },
    to: RECIPIENT,
    replyTo: { address: inquiry.email, name: inquiry.name.replace(/[\r\n]/g, ' ') },
    subject: 'Novi upit s OptiMAX web stranice',
    text: [
      'Novi upit s web stranice OptiMAX Consulting',
      'Ime: ' + inquiry.name,
      'Tvrtka: ' + (inquiry.company || '-'),
      'E-mail: ' + inquiry.email,
      '',
      inquiry.message,
    ].join('\n'),
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  if (!result.accepted?.length || result.rejected?.length) throw new Error('recipient_not_accepted');
}

export function createHandler(deliver = notify, isConfigured = configured) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'GET') return res.status(200).json({ ready: isConfigured() });
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST');
      return res.status(405).json({ ok: false });
    }
    if (!originAllowed(req)) return res.status(403).json({ ok: false });
    if (!header(req, 'content-type').toLowerCase().startsWith('application/json')) return res.status(415).json({ ok: false });
    if (!isConfigured()) return res.status(503).json({ ok: false });
    if (limited(req)) return res.status(429).json({ ok: false });
    let body;
    try {
      body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      if (JSON.stringify(body).length > 16000) return res.status(413).json({ ok: false });
    } catch { return res.status(400).json({ ok: false }); }
    const inquiry = parseInquiry(body);
    if (!inquiry) return res.status(400).json({ ok: false });
    try {
      await deliver(inquiry);
      return res.status(200).json({ ok: true });
    } catch {
      // Do not log request content, e-mail addresses, or provider credentials.
      console.warn('OptiMAX contact: delivery was not confirmed');
      return res.status(502).json({ ok: false });
    }
  };
}

export default createHandler();
