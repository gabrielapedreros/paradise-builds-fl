import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, DollarSign, ShieldCheck, Clock, Hammer, Bath, ChefHat, Home as HomeIcon } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import heroImage from "@/assets/lux-exterior.jpg";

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
      {/* Hero — brand gradient, no stock image */}
      <section className="relative isolate overflow-hidden bg-cream">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(120% 80% at 80% 20%, color-mix(in oklab, var(--logo-blue) 14%, transparent), transparent 60%), radial-gradient(110% 70% at 10% 90%, color-mix(in oklab, var(--gold) 22%, transparent), transparent 65%), linear-gradient(180deg, var(--cream), var(--alabaster))",
          }}
        />
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-20">
          <Reveal>
            <p className="eyebrow-dark">Southwest Florida</p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-4 max-w-4xl font-serif text-3xl font-medium leading-[1.05] text-charcoal sm:text-4xl md:text-5xl lg:text-6xl">
              Premier Builder &amp; Remodeler in Naples, FL
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/75">
              Paradise Homes Remodeling brings your vision to life at competitive rates — we collaborate only with the finest tradespeople in the business.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="btn-gold-glow inline-flex items-center gap-3 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+12393982136"
                className="btn-pop inline-flex items-center gap-2 border border-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-white"
              >
                (239) 398-2136
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-alabaster">
        <div className="mx-auto max-w-5xl px-6 py-10 text-center md:px-8 md:py-14">
          <Reveal>
            <p className="eyebrow-dark">Who We Are</p>
            <h2 className="mt-3 font-serif text-2xl text-charcoal md:text-3xl lg:text-4xl">
              Luxury craftsmanship at a better price.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal/70">
              Headquartered in Naples, Paradise Homes Remodeling is led by an established local contractor serving Southwest Florida since 2010. We combine hands-on site management with elite technical expertise to deliver high-end builds that stand the test of time.
            </p>
          </Reveal>

          <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 md:divide-x divide-charcoal/10">
            {credentials.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 70} className="px-2 text-xs uppercase tracking-[0.22em] text-charcoal/75 md:px-5">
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
      <section className="bg-mist py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow-dark">What We Do</p>
              <h2 className="mt-2 font-serif text-2xl text-charcoal md:text-3xl lg:text-4xl">
                Only the best from each trade.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
                Nine in-house disciplines — one accountable team — applied to kitchens, baths, whole-home renovations, and ground-up builds.
              </p>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map(({ icon: Icon, label, caption }, i) => (
              <Reveal
                key={label}
                delay={i * 90}
                className="group relative flex flex-col gap-3 border border-charcoal/10 bg-white p-5 transition-colors hover:border-[var(--logo-blue)]"
              >
                <Icon className="h-7 w-7 text-[var(--logo-blue)]" strokeWidth={1.25} />
                <p className="font-serif text-lg text-charcoal">{label}</p>
                <p className="text-sm text-charcoal/65">{caption}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-8 text-center">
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

      {/* Why Choose */}
      <section className="bg-cream py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <div className="text-center">
              <p className="eyebrow-dark">Why Choose Paradise</p>
              <h2 className="mt-2 font-serif text-2xl text-charcoal md:text-3xl lg:text-4xl">
                A standard you can feel.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 110}>
                <Icon className="h-7 w-7 text-[var(--logo-blue)]" strokeWidth={1.25} />
                <h3 className="mt-4 font-serif text-lg text-charcoal">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
