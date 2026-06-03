import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, Calendar, Clock, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Free Estimate — Paradise Homes Remodeling" },
      { name: "description", content: "Call 239-398-2136 or schedule an on-site estimate. Serving Naples and Southwest Florida." },
      { property: "og:title", content: "Get Your Free Estimate" },
      { property: "og:description", content: "Call 239-398-2136 or schedule an in-person estimate." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function getUpcomingDays(count = 14) {
  const days: { value: string; label: string }[] = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (days.length < count) {
    if (d.getDay() !== 0) {
      days.push({
        value: d.toISOString().slice(0, 10),
        label: d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
}

const timeSlots = ["8:00 AM", "9:30 AM", "11:00 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", description: "", date: "", time: "" });
  const days = getUpcomingDays();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`On-site Estimate — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nPreferred date: ${form.date}\nPreferred time: ${form.time}\n\nProject:\n${form.description}`,
    );
    window.location.href = `mailto:contact@paradisebuildsfl.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <Layout>
      <section className="bg-navy py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Free Estimate</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">
            Get Your Free Estimate
          </h1>
          <p className="mt-5 max-w-xl text-white/70">
            Call us, email us, or book an on-site visit — we'll respond promptly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl text-navy md:text-3xl">Talk to us today</h2>
            <div className="gold-divider mt-4" />

            <div className="mt-8 space-y-5">
              <a href="tel:+12393982136" className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 transition hover:border-gold hover:shadow-md">
                <Phone className="mt-0.5 h-6 w-6 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Call</p>
                  <p className="font-serif text-xl text-navy">239-398-2136</p>
                </div>
              </a>

              <a href="mailto:contact@paradisebuildsfl.com" className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 transition hover:border-gold hover:shadow-md">
                <Mail className="mt-0.5 h-6 w-6 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Email</p>
                  <p className="font-serif text-lg text-navy break-all">contact@paradisebuildsfl.com</p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-lg border border-border bg-secondary/40 p-5">
                <Clock className="mt-0.5 h-6 w-6 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Hours</p>
                  <p className="font-serif text-lg text-navy">Monday–Saturday · 8 AM – 5 PM</p>
                  <p className="mt-1 text-xs text-muted-foreground">On-site estimates weather permitting.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-7 shadow-sm md:p-9">
            <div className="flex items-center gap-2 text-gold">
              <Calendar className="h-5 w-5" />
              <span className="text-xs font-medium uppercase tracking-widest">Schedule an Appointment</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl text-navy">Book your on-site estimate</h3>

            {submitted ? (
              <div className="mt-8 rounded-lg border border-gold/40 bg-gold/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-gold" />
                <p className="mt-3 font-serif text-lg text-navy">Request prepared</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Your email client just opened with your request. If it didn't, call us at{" "}
                  <a href="tel:+12393982136" className="font-semibold text-navy underline">239-398-2136</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">Name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30" />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">Phone</label>
                  <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">Preferred Date</label>
                    <select required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30">
                      <option value="">Select a day</option>
                      {days.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">Preferred Time</label>
                    <select required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30">
                      <option value="">Select a time</option>
                      {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">Project Description</label>
                  <textarea required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Tell us briefly what you're planning…"
                    className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30" />
                </div>
                <button type="submit" className="w-full rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground shadow transition hover:brightness-95">
                  Request Appointment
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Or call us directly at{" "}
                  <a href="tel:+12393982136" className="font-semibold text-navy">239-398-2136</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
