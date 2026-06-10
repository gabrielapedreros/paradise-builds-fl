import { Resend } from "resend";

import { getServerConfig } from "@/lib/config.server";

export type EmailAttachment = {
  filename: string;
  content: string;
};

type SendEmailInput = {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  attachments?: EmailAttachment[];
};

export async function sendEmail(input: SendEmailInput) {
  const { resendApiKey, fromEmail } = getServerConfig();

  if (!resendApiKey) {
    throw new Error("Email service is not configured. Please set RESEND_API_KEY.");
  }

  const resend = new Resend(resendApiKey);
  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: input.to,
    subject: input.subject,
    html: input.html,
    text: input.text,
    attachments: input.attachments,
  });

  if (error) {
    throw new Error(`Failed to send email: ${error.message}`);
  }

  return data;
}
