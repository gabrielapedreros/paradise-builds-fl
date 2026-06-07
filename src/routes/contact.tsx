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
      {/* Intro — lightest */}
      <section className="bg-canvas-1 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="eyebrow-dark">Contact</p>
            <h1 className="mt-4 max-w-3xl font-serif text-3xl text-charcoal sm:text-4xl md:text-5xl">
              Talk to Paradise Homes today.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/80">
              Call, email, or book an on-site visit — we'll respond promptly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form — second lightest */}
      <section className="bg-canvas-2 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            {/* Sticky contact column */}
            <aside className="lg:col-span-2">
              <Reveal className="lg:sticky lg:top-28 space-y-6 text-charcoal">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-charcoal" strokeWidth={1.4} />
                  <a href="tel:+12393982136" className="text-xl font-semibold text-charcoal hover:text-[var(--logo-blue)]">
                    (239) 398-2136
                  </a>
                </div>
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-5 w-5 shrink-0 text-charcoal" strokeWidth={1.4} />
                  <a href="mailto:contact@paradisebuildsfl.com" className="text-sm text-charcoal hover:text-[var(--logo-blue)] break-all">
                    contact@paradisebuildsfl.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-charcoal" strokeWidth={1.4} />
                  <p className="text-sm text-charcoal">Monday – Saturday · 8 AM – 5 PM</p>
                </div>
                <p className="pt-2 text-xs text-charcoal/75">Serving Naples &amp; Southwest Florida.</p>
              </Reveal>
            </aside>

            {/* Appointment form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <Reveal className="border border-charcoal/15 bg-white p-8 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-charcoal" strokeWidth={1.4} />
                  <p className="mt-3 font-serif text-xl text-charcoal">Request prepared</p>
                  <p className="mt-2 text-sm text-charcoal/70">
                    Your email client just opened with your request. If it didn't, call us at{" "}
                    <a href="tel:+12393982136" className="font-semibold text-charcoal underline">(239) 398-2136</a>.
                  </p>
                </Reveal>
              ) : (
                <Reveal>
                  <form onSubmit={onSubmit} className="space-y-6 border border-charcoal/10 bg-white p-5 md:p-6">
                    <div>
                      <h2 className="font-serif text-2xl text-charcoal md:text-3xl">
                        Make an in-person appointment
                      </h2>
                      <p className="mt-2 text-xs italic text-charcoal/65">
                        On-site estimates weather permitting.
                      </p>
                    </div>

                    {/* Date + times first */}
                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-charcoal/60">Select a date</p>
                        <div className="mt-2 border border-charcoal/10 bg-white p-1.5">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={(d) => { setDate(d); setTime(""); }}
                            disabled={(d) => d < minDate || d.getDay() === 0}
                            className="w-full [--cell-size:1.6rem] p-1"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-charcoal/60">Available times</p>
                        <div className="mt-2 grid grid-cols-4 gap-1.5">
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
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.2em] text-charcoal/60">Name</label>
                        <input
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your full name"
                          className="input-line"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.2em] text-charcoal/60">Phone number</label>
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
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-charcoal/60">Project description</label>
                      <textarea
                        required
                        rows={4}
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        placeholder="Kitchen remodel, full home build, scope, timeline..."
                        className="input-line resize-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="file-upload"
                        className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-charcoal/25 bg-white/60 px-4 py-4 text-center text-xs text-charcoal/70 transition hover:border-charcoal"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const dropped = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
                          if (dropped.length) setFiles((prev) => [...prev, ...dropped]);
                        }}
                      >
                        <Upload className="h-4 w-4 text-charcoal" strokeWidth={1.4} />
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
                      className="btn-gold-glow inline-flex w-full items-center justify-center gap-2 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" /> Request this appointment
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
