import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, DollarSign, ShieldCheck, Clock } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import heroImage from "@/assets/lux-exterior.jpg";
import imgKitchen from "@/assets/lux-kitchen.jpg";
import imgBath from "@/assets/lux-bath.jpg";
import imgLiving from "@/assets/lux-living.jpg";
import imgExterior from "@/assets/lux-exterior.jpg";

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
  { icon: DollarSign, title: "Honest Pricing", text: "Clear, upfront quotes with no surprise fees or hidden add-ons later." },
  { icon: ShieldCheck, title: "Built to Last", text: "We catch problems early so your home stays solid for years to come." },
  { icon: Sparkles, title: "Quality Finishes", text: "From framing to paint, our team takes care of every detail so it looks and feels right." },
  { icon: Clock, title: "On Time, Every Time", text: "Organized timelines and clear updates — no missed days, no surprises." },
];

const offerings = [
  { image: imgKitchen, label: "Kitchens", caption: "Custom layouts and quality finishes." },
  { image: imgBath, label: "Bathrooms", caption: "Clean, modern bathroom remodels." },
  { image: imgLiving, label: "Whole-Home", caption: "Full home remodels, start to finish." },
  { image: imgExterior, label: "New Builds", caption: "New homes built for Southwest Florida." },
];

function HomePage() {
  return (
    <Layout>
      {/* Hero — architectural image, single dominant CTA */}
      <section className="relative isolate overflow-hidden bg-canvas-6">
        <img
          src={heroImage}
          alt="Naples luxury home exterior"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-32 lg:py-40">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">Naples · Southwest Florida</p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-5 max-w-4xl font-display text-white hero-text-shadow">
              Custom homes, built right the first time.
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              A local builder who handles every project on-site — honest pricing, finishes that last.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="btn-gold-glow pulse-glow inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-foreground"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+12393982136"
                className="story-link text-[12px] font-semibold uppercase tracking-[0.22em] text-white"
              >
                Or call (239) 398-2136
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
              Quality work at a better price.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/70">
              Based in Naples, Paradise Homes Remodeling is run by a local contractor who has served Southwest Florida since 2010. We handle every project on-site ourselves to make sure the work is done right and built to last.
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

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map(({ image, label, caption }, i) => (
              <Reveal
                key={label}
                from="right"
                delay={i * 90}
                className="group relative flex flex-col overflow-hidden border border-charcoal/10 bg-white transition-all hover:border-[var(--logo-blue)] hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="image-zoom relative aspect-[4/3] overflow-hidden">
                  <img src={image} alt={label} className="h-full w-full object-cover" loading="lazy" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
                <div className="flex flex-col gap-1.5 p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg text-charcoal">{label}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-charcoal/65">{caption}</p>
                </div>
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
