import { sendEmail, type EmailAttachment } from "@/lib/email/send.server";
import { getServerConfig } from "@/lib/config.server";

export type AppointmentRequest = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  description: string;
  attachments?: EmailAttachment[];
};

function ordinal(day: number): string {
  if (day >= 11 && day <= 13) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

function formatAppointmentDateTime(dateIso: string, time: string): string {
  const date = new Date(`${dateIso}T12:00:00`);
  const month = date.toLocaleString("en-US", { month: "long" });
  const day = date.getDate();
  const timeLower = time.replace(" AM", "am").replace(" PM", "pm");
  return `${month} ${day}${ordinal(day)} at ${timeLower}`;
}

function formatSubjectDateTime(dateIso: string, time: string): string {
  const date = new Date(`${dateIso}T12:00:00`);
  const month = date.toLocaleString("en-US", { month: "long" });
  const day = date.getDate();
  return `${month} ${day} @ ${time}`;
}

function phoneTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits ? `tel:+${digits.startsWith("1") ? digits : `1${digits}`}` : "#";
}

function buildClientEmail(request: AppointmentRequest) {
  const when = formatAppointmentDateTime(request.date, request.time);

  const subject = "We received your appointment request with Paradise Homes Remodeling";
  const text = `Hi ${request.name},

Thank you for reaching out! We have received your request for an on-site estimate on ${when}.

Our team will review the details and contact you shortly via phone or text at ${request.phone}. If you need to reach us sooner, you can contact our owner directly at 239-398-2136.

Best,
Paradise Homes Remodeling`;

  const html = `<p>Hi ${escapeHtml(request.name)},</p>
<p>Thank you for reaching out! We have received your request for an on-site estimate on <strong>${escapeHtml(when)}</strong>.</p>
<p>Our team will review the details and contact you shortly via phone or text at <strong>${escapeHtml(request.phone)}</strong>. If you need to reach us sooner, you can contact our owner directly at <a href="tel:+12393982136">239-398-2136</a>.</p>
<p>Best,<br>Paradise Homes Remodeling</p>`;

  return { subject, text, html };
}

function buildOwnerEmail(request: AppointmentRequest) {
  const when = formatAppointmentDateTime(request.date, request.time);
  const subjectWhen = formatSubjectDateTime(request.date, request.time);
  const telHref = phoneTelHref(request.phone);

  const subject = `NEW APPOINTMENT: ${request.name} - ${subjectWhen}`;

  const photosLine =
    request.attachments && request.attachments.length > 0
      ? `\n\nAttached Photos: ${request.attachments.length} photo(s) attached to this email.`
      : "";

  const text = `Client Name: ${request.name}
Phone: ${request.phone}
Email: ${request.email}
Requested Time: ${when}

Project Description:
${request.description}${photosLine}`;

  const photosHtml =
    request.attachments && request.attachments.length > 0
      ? `<p><strong>Attached Photos:</strong> ${request.attachments.length} photo(s) attached to this email.</p>`
      : "";

  const html = `<p><strong>Client Name:</strong> ${escapeHtml(request.name)}</p>
<p><strong>Phone:</strong> <a href="${telHref}">${escapeHtml(request.phone)}</a></p>
<p><strong>Email:</strong> <a href="mailto:${escapeHtml(request.email)}">${escapeHtml(request.email)}</a></p>
<p><strong>Requested Time:</strong> ${escapeHtml(when)}</p>
<p><strong>Project Description:</strong></p>
<p>${escapeHtml(request.description).replace(/\n/g, "<br>")}</p>
${photosHtml}`;

  return { subject, text, html };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendAppointmentEmails(request: AppointmentRequest) {
  const { ownerEmail } = getServerConfig();
  const clientEmail = buildClientEmail(request);
  const ownerEmailContent = buildOwnerEmail(request);

  await sendEmail({
    to: request.email,
    subject: clientEmail.subject,
    html: clientEmail.html,
    text: clientEmail.text,
  });

  await sendEmail({
    to: ownerEmail,
    subject: ownerEmailContent.subject,
    html: ownerEmailContent.html,
    text: ownerEmailContent.text,
    attachments: request.attachments,
  });
}
