import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { getWorkerEnv, getWorkerEnvDiagnostics } from "@/lib/worker-env";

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

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      GET: async () => {
        return Response.json({
          resendConfigured: Boolean(getWorkerEnv("RESEND_API_KEY")),
          fromEmail: getWorkerEnv("RESEND_FROM_EMAIL") ?? null,
          ownerEmail: getWorkerEnv("OWNER_EMAIL") ?? null,
          diagnostics: getWorkerEnvDiagnostics(),
        });
      },
      POST: async ({ request }) => {
        try {
          const json = await request.json();
          const data = appointmentSchema.parse(json);

          const { sendAppointmentEmails } = await import("@/lib/email/appointment.server");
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

          return Response.json({ ok: true as const });
        } catch (error) {
          const message =
            error instanceof z.ZodError
              ? "Please check the form and try again."
              : error instanceof Error
                ? error.message
                : "Failed to send appointment request.";

          console.error("POST /api/contact failed:", error);
          const status = error instanceof z.ZodError ? 400 : 500;
          return Response.json({ error: message }, { status });
        }
      },
    },
  },
});
