import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  DollarSign,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/services";
import heroImg from "@/assets/hero-beach-home.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paradise Homes Remodeling — Premier Builder in Naples, FL" },
      { name: "description", content: "Premier home builder and remodeler in Naples, FL. Serving Southwest Florida for 15+ years. Call (239) 398-2136." },
      { property: "og:title", content: "Paradise Homes Remodeling" },
      { property: "og:description", content: "Luxury builds and remodels in Naples, FL." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const credentials = [
  "CGC License",
  "EC License",
  "Lutron Certified",
  "Fully Insured",
  "15+ Years of Experience",
  "Bilingual",
];

const whyChoose = [
  {
    icon: DollarSign,
    title: "Guaranteed Pricing",
    text: "Locked-in, transparent quotes that maximize your investment — premium results without unexpected line-item fees or cut corners.",
  },
  {
    icon: ShieldCheck,
    title: "Preventative Maintenance",
    text: "We focus heavily on preventative maintenance during construction. By anticipating issues before walls are closed, we protect your property from future failures.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    text: "From the foundational framing to the final coat of paint, our highly skilled craftsmen focus entirely on finish quality and long-term durability.",
  },
  {
    icon: Clock,
    title: "Reliability",
    text: "We bring commercial-grade organization and strict timelines to every job site, eliminating the typical delays and chaos of residential remodeling.",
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
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-36 lg:py-44">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold float-up">
            Southwest Florida
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.05] text-white md:text-6xl lg:text-7xl float-up" style={{ animationDelay: "80ms" }}>
            Premier Builder &amp; Remodeler in Naples, FL
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 float-up" style={{ animationDelay: "160ms" }}>
            Whether it's residential or commercial, Paradise Homes Remodeling brings your vision to life at competitive rates. We don't cut corners; we collaborate only with the finest tradespeople in the business.
          </p>
          <div className="mt-9 float-up" style={{ animationDelay: "240ms" }}>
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
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-14 text-center md:px-8 md:pt-16 md:pb-20">
        <SectionHeading
          eyebrow="Who We Are"
          title="Luxury craftsmanship at a better price."
          center
        />
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-foreground/80">
          Headquartered in Naples, Paradise Homes Remodeling is led by an established local contractor serving Southwest Florida since 2010. We combine hands-on site management with elite technical expertise to deliver high-end residential and commercial builds that stand the test of time.
        </p>

        <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-3 gap-y-3">
          {credentials.map((c) => (
            <li
              key={c}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-navy shadow-sm"
            >
              <CheckCircle2 className="h-4 w-4 text-gold" />
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            to="/about"
            className="btn-pop inline-flex items-center gap-2 rounded-full border border-navy/20 bg-card px-7 py-3.5 text-sm font-semibold text-navy hover:border-gold hover:text-gold"
          >
            Learn more about us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-secondary/40 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Only the best from each trade."
            description="Nine in-house disciplines — one accountable team."
            center
          />
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 md:grid-cols-3">
            {services.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-gold hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-4 font-serif text-lg text-navy">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="btn-pop inline-flex items-center gap-2 rounded-full border border-navy/20 bg-card px-7 py-3.5 text-sm font-semibold text-navy hover:border-gold hover:text-gold"
            >
              See Full Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose – refined neutral spotlight */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/60 py-16 md:py-24">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--navy)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full opacity-15 blur-3xl"
          style={{ background: "var(--gold)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6 md:px-8">
          <div className="text-center">
            <p className="eyebrow-dark">Why Choose Paradise Homes Remodeling</p>
            <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl lg:text-5xl">
              A standard you can feel.
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group relative rounded-2xl border border-border bg-card/90 p-6 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-gold hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-4 font-serif text-lg text-navy">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </Layout>
  );
}
