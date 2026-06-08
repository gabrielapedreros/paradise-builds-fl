import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Phone, Mail, Clock, CheckCircle2, Send, Upload } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Calendar } from "@/components/ui/calendar";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Paradise Homes Remodeling" },
      { name: "description", content: "Call (239) 398-2136 or schedule an on-site estimate. Serving Naples and Southwest Florida." },
      { property: "og:title", content: "Talk to Paradise Homes Today" },
      { property: "og:description", content: "Call (239) 398-2136 or schedule an in-person estimate." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const allTimes = [
  "8:00 AM", "9:00 AM", "10:00 AM",
  "11:00 AM", "12:00 PM", "1:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM",
];

function ContactPage() {
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string>("");
  const [form, setForm] = useState({ name: "", phone: "", description: "" });
  const [files, setFiles] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const minDate = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const attachments = files.length
      ? `\n\nAttachments: ${files.map((f) => f.name).join(", ")}`
      : "";
    const subject = encodeURIComponent(`On-site Appointment — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nPreferred date: ${date?.toDateString() ?? ""}\nPreferred time: ${time}\n\nProject description:\n${form.description}${attachments}`,
    );
    window.location.href = `mailto:contact@paradisebuildsfl.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <Layout showReviews={false} showCallCta={false}>
      {/* Intro — second darkest */}
      <section className="bg-canvas-1 py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="eyebrow-dark">Contact</p>
            <h1 className="mt-4 max-w-3xl text-charcoal">
              Talk to Paradise Homes today.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/80">
              Call, email, or book an on-site visit — we'll respond promptly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form */}
      <section className="bg-canvas-2 py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
            {/* Sticky contact column */}
            <aside className="lg:col-span-2">
              <Reveal className="lg:sticky lg:top-28 space-y-3 text-charcoal">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[var(--logo-blue)]" strokeWidth={1.6} />
                  <a href="tel:+12393982136" className="text-sm text-charcoal hover:text-[var(--logo-blue)]">
                    (239) 398-2136
                  </a>
                </div>
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--logo-blue)]" strokeWidth={1.6} />
                  <a href="mailto:contact@paradisebuildsfl.com" className="text-sm text-charcoal hover:text-[var(--logo-blue)] break-all">
                    contact@paradisebuildsfl.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[var(--logo-blue)]" strokeWidth={1.6} />
                  <p className="text-sm text-charcoal">Monday – Saturday · 8 AM – 5 PM</p>
                </div>
                <p className="pt-2 text-xs text-charcoal/65">Serving Naples &amp; Southwest Florida.</p>
              </Reveal>
            </aside>

            {/* Appointment form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <Reveal className="border border-charcoal/15 bg-white p-6">
                  <CheckCircle2 className="h-8 w-8 text-[var(--logo-blue)]" strokeWidth={1.5} />
                  <p className="mt-3 text-lg font-semibold text-charcoal">Request prepared</p>
                  <p className="mt-2 text-sm text-charcoal/70">
                    Your email client just opened with your request. If it didn't, call us at{" "}
                    <a href="tel:+12393982136" className="font-semibold text-charcoal underline">(239) 398-2136</a>.
                  </p>
                </Reveal>
              ) : (
                <Reveal>
                  <form onSubmit={onSubmit} className="space-y-5 border border-charcoal/10 bg-white p-5 md:p-6">
                    <div>
                      <h2 className="text-charcoal" style={{ fontSize: "1.25rem" }}>
                        Make an in-person appointment
                      </h2>
                      <p className="mt-1 text-xs italic text-charcoal/65">
                        On-site estimates weather permitting.
                      </p>
                    </div>

                    {/* Date + times first */}
                    <div className="grid items-start gap-3 grid-cols-2">
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Select a date</p>
                        <div className="mt-2 w-full border border-charcoal/10 bg-white p-1 [&_.rdp]:text-[9px] [&_.rdp]:w-full [&_.rdp-month]:w-full [&_.rdp-months]:gap-0 [&_table]:w-full [&_button]:h-6 [&_button]:w-full [&_button]:max-w-[28px] [&_button]:mx-auto [&_button]:text-[9px] [&_button]:p-0 [&_th]:text-[8px] [&_th]:font-medium [&_th]:p-0 [&_caption]:text-[11px] [&_caption_label]:text-[11px] [&_.rdp-nav_button]:h-5 [&_.rdp-nav_button]:w-5">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={(d) => { setDate(d); setTime(""); }}
                            disabled={(d) => d < minDate || d.getDay() === 0}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Available times</p>
                        <div className="mt-2 grid grid-cols-2 gap-1.5">
                          {allTimes.map((t) => {
                            const active = time === t;
                            const disabled = !date;
                            return (
                              <button
                                key={t}
                                type="button"
                                disabled={disabled}
                                onClick={() => setTime(t)}
                                className={`border px-1 py-1.5 text-[10px] uppercase tracking-[0.1em] transition ${
                                  active
                                    ? "border-charcoal bg-charcoal text-white"
                                    : disabled
                                    ? "cursor-not-allowed border-charcoal/10 bg-transparent text-charcoal/30"
                                    : "border-charcoal/20 bg-white text-charcoal hover:border-charcoal"
                                }`}
                              >
                                {t}
                              </button>
                            );
                          })}
                        </div>
                        {!date && (
                          <p className="mt-2 text-xs text-charcoal/55">Pick a date to see available times.</p>
                        )}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Name</label>
                        <input
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your full name"
                          className="input-line"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Phone number</label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="(239) 555-0100"
                          className="input-line"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Project description</label>
                      <textarea
                        required
                        rows={3}
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        placeholder="Kitchen remodel, full home build, scope, timeline..."
                        className="input-line resize-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="file-upload"
                        className="flex cursor-pointer items-center gap-2 border border-dashed border-charcoal/25 bg-white/60 px-3 py-2.5 text-xs text-charcoal/70 transition hover:border-charcoal"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const dropped = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
                          if (dropped.length) setFiles((prev) => [...prev, ...dropped]);
                        }}
                      >
                        <Upload className="h-3.5 w-3.5 text-charcoal" strokeWidth={1.6} />
                        <span>
                          <span className="font-semibold text-charcoal">Attach photos</span> (optional)
                          {files.length > 0 && ` · ${files.length} selected`}
                        </span>
                        <input
                          id="file-upload"
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
                        />
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={!date || !time}
                      className="btn-gold-glow inline-flex items-center gap-2 bg-gold px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-foreground disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" /> Request this appointment
                    </button>
                  </form>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
