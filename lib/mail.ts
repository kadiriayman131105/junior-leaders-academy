import nodemailer from "nodemailer";

function inbox() {
  return process.env.SCHOOL_EMAIL?.trim() || "";
}

function appPassword() {
  return (process.env.GMAIL_APP_PASSWORD || "").replace(/\s/g, "");
}

export function mailReady() {
  return Boolean(inbox() && appPassword());
}

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function emailShell(title: string, body: string) {
  return `<div style="margin:0;padding:0;background:#FFF8F4">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;font-family:Arial,sans-serif;color:#232E40">
      <div style="height:8px;background:#FC6703"></div>
      <div style="padding:28px">
        <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#C24E02">Junior Leaders Academy</p>
        <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3">${title}</h1>
        ${body}
      </div>
    </div>
  </div>`;
}

function transport() {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: inbox(), pass: appPassword() },
  });
}

export async function sendSchoolMail(input: {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: { filename: string; content: Buffer }[];
}) {
  const to = inbox();
  await transport().sendMail({
    from: `Junior Leaders Academy <${to}>`,
    to,
    replyTo: input.replyTo || undefined,
    subject: input.subject,
    html: input.html,
    attachments: input.attachments,
  });
  return true;
}

export async function sendParentMail(input: { to: string; subject: string; html: string }) {
  const from = inbox();
  await transport().sendMail({
    from: `Junior Leaders Academy <${from}>`,
    to: input.to,
    replyTo: from,
    subject: input.subject,
    html: input.html,
  });
}
