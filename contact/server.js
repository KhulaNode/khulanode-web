'use strict';

const http = require('node:http');
const nodemailer = require('nodemailer');

const {
  EMAIL_ADAPTER,
  EMAIL_FROM_NAME,
  EMAIL_FROM_ADDRESS,
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USERNAME,
  SMTP_PASSWORD,
} = process.env;

const port = Number(SMTP_PORT);
const mailer = EMAIL_ADAPTER === 'smtp' && EMAIL_FROM_NAME && EMAIL_FROM_ADDRESS &&
  SMTP_HOST && Number.isInteger(port) && port > 0 && port <= 65535 &&
  SMTP_USERNAME && SMTP_PASSWORD
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user: SMTP_USERNAME, pass: SMTP_PASSWORD },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 15000,
      disableFileAccess: true,
      disableUrlAccess: true,
    })
  : null;

const services = new Map([
  ['website', 'Business website'],
  ['website-mail', 'Business website + KhulaMail'],
  ['email', 'Professional email'],
  ['booking', 'Booking and scheduling'],
  ['store', 'Online store'],
  ['payments', 'Payments and subscriptions'],
  ['automation', 'Workflow automation'],
  ['other', 'Something else'],
]);

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function reply(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(body));
}

async function readForm(req) {
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new RequestError(415, 'Please submit the enquiry through the website form.');
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > 16 * 1024) {
      req.resume();
      throw new RequestError(413, 'The enquiry is too long.');
    }
    chunks.push(chunk);
  }

  let data;
  try {
    data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new RequestError(400, 'Please check the form and try again.');
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new RequestError(400, 'Please check the form and try again.');
  }
  return data;
}

function field(value, limit) {
  if (typeof value !== 'string') return '';
  const clean = value.trim();
  return clean.length <= limit ? clean : '';
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

async function sendEnquiry(req, res) {
  try {
    const data = await readForm(req);
    const company = field(data.company, 120).replace(/\s+/g, ' ');
    const email = field(data.email, 254);
    const phone = field(data.phone, 40);
    const service = services.get(data.service);
    const message = field(data.message, 3000);

    if (
      !company || !service || !message ||
      !/^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(email) ||
      (data.phone && !/^[+()\d. -]{7,40}$/.test(phone))
    ) {
      throw new RequestError(400, 'Please check your company name, contact details, service and message.');
    }
    if (!mailer) {
      throw new RequestError(503, 'Online enquiries are temporarily unavailable. Please email admin@khulanode.com.');
    }

    if (!data.website) {
      const fields = [['Company', company], ['Email', email], ['Phone', phone || 'Not provided'], ['Service', service], ['Message', message]];
      const text = fields.map(([label, value]) => `${label}: ${value}`).join('\n\n');
      const rows = fields.map(([label, value]) =>
        `<tr><th scope="row" style="text-align:left;vertical-align:top;padding:10px 14px;border-bottom:1px solid #dce6e6">${label}</th><td style="padding:10px 14px;border-bottom:1px solid #dce6e6;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
      ).join('');
      await mailer.sendMail({
        from: { name: EMAIL_FROM_NAME, address: EMAIL_FROM_ADDRESS },
        to: EMAIL_FROM_ADDRESS,
        replyTo: { address: email },
        subject: `KhulaNode website enquiry: ${service} — ${company}`,
        text,
        html: `<div style="font-family:Arial,sans-serif;color:#102433"><h1 style="background:#071827;color:#fff;padding:16px;font-size:22px">New KhulaNode website enquiry</h1><table style="border-collapse:collapse;width:100%;max-width:640px">${rows}</table></div>`,
      });
    }
    reply(res, 200, { ok: true, message: 'Thank you. Your enquiry has been sent.' });
  } catch (error) {
    if (error instanceof RequestError) {
      reply(res, error.status, { ok: false, message: error.message });
      return;
    }
    console.error('Enquiry delivery failed:', error.code || error.name);
    reply(res, 502, { ok: false, message: 'We couldn’t send your enquiry. Please try again or email admin@khulanode.com.' });
  }
}

http.createServer({ requestTimeout: 20000, headersTimeout: 10000 }, (req, res) => {
  if (req.url === '/health' && req.method === 'GET') {
    reply(res, 200, { ok: true });
  } else if (req.url !== '/api/contact') {
    reply(res, 404, { ok: false, message: 'Not found.' });
  } else if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    reply(res, 405, { ok: false, message: 'Method not allowed.' });
  } else {
    void sendEnquiry(req, res);
  }
}).listen(3000, '0.0.0.0');
