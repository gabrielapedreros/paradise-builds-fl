import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Phone, Mail, Calendar as CalendarIcon, Clock, CheckCircle2, Send, Upload } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Calendar } from "@/components/ui/calendar";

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
    const subject = encodeURIComponent(`On-site Estimate — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nPreferred date: ${date?.toDateString() ?? ""}\nPreferred time: ${time}\n\nProject description:\n${form.description}${attachments}`,
    );
    window.location.href = `mailto:contact@paradisebuildsfl.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <Layout showReviews={false} showCallCta={false}>
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="eyebrow-dark">Contact</p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl text-charcoal md:text-6xl lg:text-7xl">
            Talk to Paradise Homes today.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal/70">
            Call us, email us, or book an on-site visit — we'll respond promptly.
          </p>
        </div>
      </section>

      <section className="bg-alabaster py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid gap-16 lg:grid-cols-5 lg:gap-20">
            {/* Sticky contact column */}
            <aside className="lg:col-span-2">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow-dark">Get in Touch</p>
                <h2 className="mt-4 font-serif text-3xl text-charcoal md:text-4xl">
                  Direct lines to our team.
                </h2>
                <div className="mt-10 space-y-8">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-charcoal/50">Call</p>
                    <a href="tel:+12393982136" className="mt-2 inline-flex items-center gap-3 font-serif text-2xl text-charcoal hover:text-[var(--logo-blue)]">
                      <Phone className="h-5 w-5 text-[var(--logo-blue)]" strokeWidth={1.25} />
                      (239) 398-2136
                    </a>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-charcoal/50">Email</p>
                    <a href="mailto:contact@paradisebuildsfl.com" className="mt-2 inline-flex items-center gap-3 font-serif text-lg text-charcoal hover:text-[var(--logo-blue)] break-all">
                      <Mail className="h-5 w-5 text-[var(--logo-blue)]" strokeWidth={1.25} />
                      contact@paradisebuildsfl.com
                    </a>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-charcoal/50">Hours</p>
                    <p className="mt-2 inline-flex items-center gap-3 font-serif text-lg text-charcoal">
                      <Clock className="h-5 w-5 text-[var(--logo-blue)]" strokeWidth={1.25} />
                      Monday – Saturday · 8 AM – 5 PM
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Stepped form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="border border-charcoal/15 bg-white p-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--logo-blue)]" strokeWidth={1.25} />
                  <p className="mt-4 font-serif text-2xl text-charcoal">Request prepared</p>
                  <p className="mt-2 text-sm text-charcoal/65">
                    Your email client just opened with your request. If it didn't, call us at{" "}
                    <a href="tel:+12393982136" className="font-semibold text-charcoal underline">(239) 398-2136</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-16">
                  {/* Step 1 */}
                  <section>
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-3xl text-[var(--logo-blue)]">01</span>
                      <h3 className="font-serif text-2xl text-charcoal md:text-3xl">
                        Select a date &amp; time
                      </h3>
                    </div>
                    <p className="ml-12 mt-2 text-sm italic text-charcoal/55">
                      On-site estimates weather permitting.
                    </p>

                    <div className="mt-8 grid gap-10 xl:grid-cols-2">
                      <div>
                        <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-charcoal/55">
                          <CalendarIcon className="h-3.5 w-3.5 text-[var(--logo-blue)]" /> Date
                        </p>
                        <div className="mt-4 border border-charcoal/10 bg-white p-2">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={(d) => { setDate(d); setTime(""); }}
                            disabled={(d) => d < minDate || d.getDay() === 0}
                            className="w-full"
                          />
                        </div>
                      </div>

                      <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-charcoal/55">Available times</p>
                        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {allTimes.map((t) => {
                            const active = time === t;
                            const disabled = !date;
                            return (
                              <button
                                key={t}
                                type="button"
                                disabled={disabled}
                                onClick={() => setTime(t)}
                                className={`border px-3 py-2.5 text-xs uppercase tracking-[0.15em] transition ${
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
                          <p className="mt-3 text-xs text-charcoal/50">
                            Pick a date to see available times.
                          </p>
                        )}
                      </div>
                    </div>
                  </section>

                  {/* Step 2 */}
                  <section>
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-3xl text-[var(--logo-blue)]">02</span>
                      <h3 className="font-serif text-2xl text-charcoal md:text-3xl">
                        Your details
                      </h3>
                    </div>

                    <div className="ml-0 mt-8 space-y-7 md:ml-12">
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.28em] text-charcoal/55">Name</label>
                        <input
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your full name"
                          className="input-line"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.28em] text-charcoal/55">Phone number</label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="(239) 555-0100"
                          className="input-line"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.28em] text-charcoal/55">Project description</label>
                        <textarea
                          required
                          rows={4}
                          value={form.description}
                          onChange={(e) => setForm({ ...form, description: e.target.value })}
                          placeholder="Kitchen remodel, full home build, scope, timeline..."
                          className="input-line resize-none"
                        />
                      </div>
                    </div>
                  </section>

                  {/* Step 3 — drag/drop upload */}
                  <section>
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-3xl text-[var(--logo-blue)]">03</span>
                      <h3 className="font-serif text-2xl text-charcoal md:text-3xl">
                        Attach photos
                      </h3>
                    </div>

                    <label
                      htmlFor="file-upload"
                      className="ml-0 mt-8 flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-charcoal/25 bg-white px-6 py-12 text-center transition hover:border-charcoal md:ml-12"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const dropped = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
                        if (dropped.length) setFiles((prev) => [...prev, ...dropped]);
                      }}
                    >
                      <Upload className="h-6 w-6 text-[var(--logo-blue)]" strokeWidth={1.25} />
                      <p className="text-sm text-charcoal/75">
                        <span className="font-semibold text-charcoal">Click to upload</span> or drag &amp; drop
                      </p>
                      <p className="text-xs text-charcoal/50">PNG, JPG up to 10MB · optional</p>
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
                      />
                      {files.length > 0 && (
                        <p className="mt-2 text-xs text-charcoal/65">
                          {files.length} file{files.length === 1 ? "" : "s"} selected
                        </p>
                      )}
                    </label>
                  </section>

                  <div className="md:ml-12">
                    <button
                      type="submit"
                      disabled={!date || !time}
                      className="btn-gold-glow inline-flex w-full items-center justify-center gap-2 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                      <Send className="h-4 w-4" /> Request this appointment
                    </button>
                    <p className="mt-3 text-xs text-charcoal/55">
                      Or call{" "}
                      <a href="tel:+12393982136" className="font-semibold text-charcoal underline">(239) 398-2136</a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
