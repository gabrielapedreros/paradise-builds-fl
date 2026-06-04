import { createFileRoute, Link } from "@tanstack/react-router";
import { Ruler, Hammer, ShieldCheck, ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { CallCta } from "@/components/CallCta";
import { services } from "@/lib/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Paradise Homes Remodeling" },
      { name: "description", content: "Full-service construction and remodeling in Naples, FL: kitchens, baths, epoxy, electrical, plumbing, HVAC, and more." },
      { property: "og:title", content: "Services — Paradise Homes Remodeling" },
      { property: "og:description", content: "Nine in-house trades. One accountable team." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const whyUs = [
  {
    icon: Ruler,
    title: "Blueprint-driven",
    text: "Every project begins with precise planning and clear documentation.",
  },
  {
    icon: Hammer,
    title: "Highly skilled trades",
    text: "Veteran in-house experts across every trade we offer.",
  },
  {
    icon: ShieldCheck,
    title: "Preventative maintenance",
    text: "We build to last — anticipating issues before they appear.",
  },
];

function ServicesPage() {
  return (
    <Layout showReviews={false}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--gold)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold float-up">Services</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl float-up" style={{ animationDelay: "80ms" }}>
            Full-Service Construction &amp; Remodeling
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/75 float-up" style={{ animationDelay: "160ms" }}>
            Every trade you need, managed under one accountable roof.
          </p>
        </div>
      </section>

      {/* Services grid – elevated cards on warm tint */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, description, icon: Icon }, i) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl float-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/0 transition-all duration-500 group-hover:bg-gold/10" />
                <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40 transition group-hover:bg-gold/25">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="relative mt-5 font-serif text-xl text-navy">{title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="btn-gold-glow inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground"
            >
              Get a free estimate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* The Paradise Difference — navy spotlight, matches home */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--gold)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--gold)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">The Paradise Difference</p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl md:text-4xl lg:text-5xl">
            Built smarter. Finished better.
          </h2>
          <div className="gold-divider mt-6" />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {whyUs.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition hover:-translate-y-1 hover:border-gold/60 hover:bg-white/[0.07]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-5 font-serif text-xl text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-border" />
      <CallCta />
    </Layout>
  );
}
