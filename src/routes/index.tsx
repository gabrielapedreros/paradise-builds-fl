import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  DollarSign,
  Hammer,
  ShieldCheck,
  Home as HomeIcon,
  Building2,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/services";
import heroImg from "@/assets/hero-beach-home.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paradise Homes Remodeling — Luxury Home Builder in Naples, FL" },
      { name: "description", content: "Naples' premier luxury home builder and remodeler. Serving Southwest Florida for 15+ years. Call (239) 398-2136." },
      { property: "og:title", content: "Paradise Homes Remodeling" },
      { property: "og:description", content: "Luxury builds and remodels in Naples, FL." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const whoWeAreList = [
  { title: "Licensed & Insured", text: "CGC + EC, fully insured." },
  { title: "15+ Years Experience", text: "Trusted across SWFL since 2010." },
  { title: "Bilingual Team", text: "English & Spanish." },
];

const whyChoose = [
  {
    icon: DollarSign,
    title: "Better Prices",
    text: "Guaranteed quotes that consistently beat competing contractors — without cutting corners on materials or trades.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    text: "From blueprint to final walkthrough, we focus on finish quality and preventative maintenance.",
  },
  {
    icon: Hammer,
    title: "In-House Craftsmen",
    text: "Veteran tradespeople across every discipline — one accountable team, start to finish.",
  },
  {
    icon: ShieldCheck,
    title: "Built to Last",
    text: "Institutional-grade discipline on every project. We anticipate issues before they appear.",
  },
];

function HomePage() {
  return (
    <Layout>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt="Luxury beachfront home in Naples, Florida"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/60 to-navy/30" />
        </div>
        <div className="mx-auto max-w-7xl px-6 py-28 md:px-8 md:py-40 lg:py-48">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold float-up">
            Southwest Florida
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.05] text-white md:text-6xl lg:text-7xl float-up" style={{ animationDelay: "80ms" }}>
            Naples' Premier Luxury Home Builder &amp; Remodeler
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 float-up" style={{ animationDelay: "160ms" }}>
            Paradise Homes Remodeling builds and renovates luxury residences
            across Southwest Florida — meticulous, licensed, and bilingual.
          </p>
          <div className="mt-10 float-up" style={{ animationDelay: "240ms" }}>
            <Link
              to="/contact"
              className="btn-gold-glow inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-gold-foreground"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Who We Are"
          title="Luxury craftsmanship at a better price."
          center
        />
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-foreground/80">
          Accuracy General Contractors, doing business as Paradise Homes
          Remodeling, has been a trusted name in Southwest Florida
          construction since 2010 — bringing institutional-grade discipline
          to every project, large or small.
        </p>

        <ul className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
          {whoWeAreList.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <CheckCircle2 className="h-5 w-5 text-gold" />
              <p className="mt-3 font-serif text-base text-navy">{item.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>

        <Link
          to="/about"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold"
        >
          Learn more about us <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* What We Do – simple list (moved up, directly under Who We Are) */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Every trade, under one roof"
            description="Nine in-house disciplines — one accountable team."
            center
          />
          <ul className="mx-auto mt-12 grid max-w-4xl gap-x-10 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
            {services.map(({ title, icon: Icon }) => (
              <li key={title} className="flex items-center gap-3 border-b border-border/60 py-3">
                <Icon className="h-5 w-5 shrink-0 text-gold" />
                <span className="font-serif text-base text-navy">{title}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="btn-pop inline-flex items-center gap-2 rounded-full border border-navy/20 bg-card px-7 py-3.5 text-sm font-semibold text-navy hover:border-gold hover:text-gold"
            >
              See full services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Residential / Commercial */}
      <section className="bg-secondary/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <SectionHeading eyebrow="Who We Serve" title="Residential & Commercial" center />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              { icon: HomeIcon, title: "Residential", text: "Homeowners, HOAs, and condominiums — luxury new builds and full-home renovations." },
              { icon: Building2, title: "Commercial", text: "Partnering with land developers and commercial owners on ground-up builds and full build-outs." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-8 shadow-sm transition hover:border-gold hover:shadow-md">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-5 font-serif text-2xl text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose – navy spotlight */}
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
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
            Why Choose Paradise Homes Remodeling
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl md:text-4xl lg:text-5xl">
            A standard you can feel.
          </h2>
          <div className="gold-divider mt-6" />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition hover:border-gold/60 hover:bg-white/[0.07] hover:-translate-y-1"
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

      {/* All services – simple list */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Every trade, under one roof"
            description="Nine in-house disciplines — one accountable team."
            center
          />
          <ul className="mx-auto mt-12 grid max-w-4xl gap-x-10 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
            {services.map(({ title, icon: Icon }) => (
              <li key={title} className="flex items-center gap-3 border-b border-border/60 py-3">
                <Icon className="h-5 w-5 shrink-0 text-gold" />
                <span className="font-serif text-base text-navy">{title}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="btn-pop inline-flex items-center gap-2 rounded-full border border-navy/20 bg-card px-7 py-3.5 text-sm font-semibold text-navy hover:border-gold hover:text-gold"
            >
              See full services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
