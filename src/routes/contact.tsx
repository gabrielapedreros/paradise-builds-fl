import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Phone, Mail, Calendar as CalendarIcon, Clock, CheckCircle2, Send } from "lucide-react";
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
      <section className="bg-navy py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Contact</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">
            Talk to Paradise Homes Today
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Call us, email us, or book an on-site visit — we'll respond promptly.
          </p>
        </div>
      </section>

      <div className="section-rule" />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20">

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-navy md:text-3xl">Contact Information</h2>
            <div className="gold-divider mt-4" />

            <div className="mt-8 space-y-5">
              <a href="tel:+12393982136" className="btn-pop flex items-start gap-4 rounded-2xl border border-border bg-card p-5 hover:border-gold">
                <Phone className="mt-0.5 h-6 w-6 text-[var(--logo-blue)]" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Call</p>
                  <p className="font-serif text-xl text-navy">(239) 398-2136</p>
                </div>
              </a>

              <a href="mailto:contact@paradisebuildsfl.com" className="btn-pop flex items-start gap-4 rounded-2xl border border-border bg-card p-5 hover:border-gold">
                <Mail className="mt-0.5 h-6 w-6 text-[var(--logo-blue)]" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Email</p>
                  <p className="font-serif text-lg text-navy break-all">contact@paradisebuildsfl.com</p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5">
                <Clock className="mt-0.5 h-6 w-6 text-[var(--logo-blue)]" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Hours</p>
                  <p className="font-serif text-lg text-navy">Monday–Saturday · 8 AM – 5 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-7 shadow-sm md:p-10 lg:col-span-3">
            <h3 className="font-serif text-3xl text-navy md:text-4xl">
              Pick a date <span className="text-[var(--logo-blue)]">&amp;</span> time
            </h3>
            <p className="mt-2 text-sm text-muted-foreground italic">
              On-site estimates weather permitting.
            </p>


            {submitted ? (
              <div className="mt-8 rounded-2xl border border-gold/40 bg-gold/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--logo-blue)]" />
                <p className="mt-3 font-serif text-lg text-navy">Request prepared</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Your email client just opened with your request. If it didn't, call us at{" "}
                  <a href="tel:+12393982136" className="font-semibold text-navy underline">(239) 398-2136</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 space-y-7">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-navy">
                      <CalendarIcon className="h-4 w-4 text-[var(--logo-blue)]" /> Select a date
                    </p>
                    <div className="mt-3 rounded-2xl border border-border bg-background p-2">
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
                    <p className="text-sm font-semibold text-navy">Available times</p>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {allTimes.map((t) => {
                        const active = time === t;
                        const disabled = !date;
                        return (
                          <button
                            key={t}
                            type="button"
                            disabled={disabled}
                            onClick={() => setTime(t)}
                            className={`rounded-full border px-3 py-2 text-xs font-medium transition ${
                              active
                                ? "border-gold bg-gold text-gold-foreground shadow"
                                : disabled
                                ? "cursor-not-allowed border-border bg-muted/40 text-muted-foreground/60"
                                : "border-border bg-card text-navy hover:border-gold hover:bg-gold/10"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    {!date && (
                      <p className="mt-3 text-xs text-muted-foreground">
                        Pick a date to see available times.
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy">Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-full border border-input bg-background px-5 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy">Phone number</label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(239) 555-0100"
                      className="mt-2 w-full rounded-full border border-input bg-background px-5 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy">Project description:</label>
                    <textarea
                      required
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Short description — e.g. kitchen remodel, full home build, scope or timeline."
                      className="mt-2 w-full rounded-2xl border border-input bg-background px-5 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy">Attach photos (optional)</label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
                      className="mt-2 block w-full cursor-pointer rounded-2xl border border-input bg-background px-5 py-3 text-sm file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:brightness-110"
                    />
                    {files.length > 0 && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        {files.length} file{files.length === 1 ? "" : "s"} selected
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!date || !time}
                  className="btn-gold-glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-semibold text-gold-foreground disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" /> Request this appointment
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Or call{" "}
                  <a href="tel:+12393982136" className="font-semibold text-navy">(239) 398-2136</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

    </Layout>
  );
}
