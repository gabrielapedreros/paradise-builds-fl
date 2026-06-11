import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { sendAppointmentEmails } from "@/lib/email/appointment.server";

const attachmentSchema = z.object({
  filename: z.string().min(1).max(255),
  contentType: z.string().min(1),
  content: z.string().min(1),
});

const appointmentSchema = z.object({
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(254),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().trim().min(1).max(20),
  description: z.string().trim().min(1).max(5000),
  attachments: z.array(attachmentSchema).max(5).optional(),
});

export const submitContactAppointment = createServerFn({ method: "POST" })
  .inputValidator(appointmentSchema)
  .handler(async ({ data }) => {
    try {
      await sendAppointmentEmails({
        name: data.name,
        phone: data.phone,
        email: data.email,
        date: data.date,
        time: data.time,
        description: data.description,
        attachments: data.attachments?.map(({ filename, content }) => ({
          filename,
          content,
        })),
      });

      return { ok: true as const };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to send appointment request.";
      console.error("submitContactAppointment failed:", error);
      throw new Error(message);
    }
  });
