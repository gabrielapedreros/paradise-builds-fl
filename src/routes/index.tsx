import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, DollarSign, ShieldCheck, Clock, Hammer, Bath, ChefHat, Home as HomeIcon } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import heroImage from "@/assets/hero-beach-home.jpg";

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

const credentials = ["CGC License", "EC License", "Lutron Certified", "Fully Insured", "15+ Years", "Bilingual"];

const whyChoose = [
  { icon: DollarSign, title: "Guaranteed Pricing", text: "Locked-in, transparent quotes — premium results without unexpected line-item fees." },
  { icon: ShieldCheck, title: "Preventative Maintenance", text: "We anticipate issues before walls close, protecting your property from costly future failures." },
  { icon: Sparkles, title: "Attention to Detail", text: "From framing to the final coat of paint, our craftsmen focus on finish quality and durability." },
  { icon: Clock, title: "Reliability", text: "Commercial-grade organization and strict timelines — no chaos, no surprises." },
];

const offerings = [
  { icon: ChefHat, label: "Kitchens", caption: "Bespoke layouts, premium finishes." },
  { icon: Bath, label: "Bathrooms", caption: "Spa-inspired, stone-driven design." },
  { icon: HomeIcon, label: "Whole-Home", caption: "Considered renovations end-to-end." },
  { icon: Hammer, label: "New Builds", caption: "Ground-up homes for Southwest Florida." },
];

function HomePage() {
  return (
    <Layout>
      {/* Hero — stock image background */}
      <section className="relative isolate overflow-hidden bg-canvas-1">
        <img
          src={heroImage}
          alt="Luxury Naples home exterior"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#f0f8ff]/90 via-[#f0f8ff]/75 to-[#f0f8ff]/45" />
        <div className="mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-charcoal/70">Southwest Florida</p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-4 max-w-3xl font-semibold leading-[1.05] text-charcoal">
              Premier Builder &amp; Remodeler in Naples, FL
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-charcoal/80 md:text-base">
              Paradise Homes Remodeling brings your vision to life at competitive rates — we collaborate only with the finest tradespeople in the business.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="btn-gold-glow pulse-glow inline-flex items-center gap-2 bg-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-foreground"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+12393982136"
                className="btn-pop inline-flex items-center gap-2 border border-charcoal px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-white"
              >
                Call Now
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-canvas-2">
        <div className="mx-auto max-w-5xl px-6 py-10 md:px-8 md:py-14">
          <Reveal>
            <p className="eyebrow-dark">Who We Are</p>
            <h2 className="mt-3 text-charcoal">
              Luxury craftsmanship at a better price.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/70">
              Headquartered in Naples, Paradise Homes Remodeling is led by an established local contractor serving Southwest Florida since 2010. We combine hands-on site management with elite technical expertise to deliver high-end builds that stand the test of time.
            </p>
          </Reveal>

          <ul className="mt-8 flex max-w-4xl flex-wrap items-start justify-start gap-2.5">
            {credentials.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 70} className="credential-chip">
                {c}
              </Reveal>
            ))}
          </ul>

          <Reveal delay={300}>
            <div className="mt-8">
              <Link
                to="/about"
                className="btn-pop inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-[var(--logo-blue)] hover:border-[var(--logo-blue)]"
              >
                Learn more about us <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What We Do — icon cards, no stock imagery */}
      <section className="bg-canvas-3 py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow-dark">What We Do</p>
              <h2 className="mt-2 text-charcoal">
                Only the best from each trade.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
                Nine in-house disciplines — one accountable team — applied to kitchens, baths, whole-home renovations, and ground-up builds.
              </p>
            </Reveal>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            {offerings.map(({ icon: Icon, label, caption }, i) => (
              <Reveal
                key={label}
                from="right"
                delay={i * 90}
                className="group relative flex flex-col gap-2 border border-charcoal/10 bg-white p-3.5 sm:p-4 transition-colors hover:border-[var(--logo-blue)]"
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-[var(--logo-blue)]" strokeWidth={1.25} />
                <p className="text-sm sm:text-base text-charcoal">{label}</p>
                <p className="text-xs sm:text-sm text-charcoal/65">{caption}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-8">
              <Link
                to="/services"
                className="btn-pop inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-[var(--logo-blue)] hover:border-[var(--logo-blue)]"
              >
                What we have to offer <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose — high-contrast navy block to make it pop */}
      <section className="bg-canvas-5 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">★ Why Choose Paradise</p>
            <h2 className="mt-2 text-white">
              A standard you can feel.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#cfe4f0]/80">
              Four reasons homeowners across Southwest Florida hire us once and keep us on speed dial.
            </p>
          </Reveal>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            {whyChoose.map(({ icon: Icon, title, text }, i) => (
              <Reveal
                key={title}
                from="right"
                delay={i * 110}
                className="group flex flex-col sm:flex-row gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3.5 sm:p-5 transition-colors hover:border-[var(--gold)]"
              >
                <span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-[var(--gold)]/15 ring-1 ring-[var(--gold)]/40 transition-transform group-hover:scale-110">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-[var(--gold)]" strokeWidth={1.6} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#cfe4f0]/85">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
