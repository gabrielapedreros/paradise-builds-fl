import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  DollarSign,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import heroImg from "@/assets/hero-beach-home.jpg";
import luxKitchen from "@/assets/lux-kitchen.jpg";
import luxBath from "@/assets/lux-bath.jpg";
import luxLiving from "@/assets/lux-living.jpg";
import luxExterior from "@/assets/lux-exterior.jpg";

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
  "15+ Years",
  "Bilingual",
];

const whyChoose = [
  {
    icon: DollarSign,
    title: "Guaranteed Pricing",
    text: "Locked-in, transparent quotes that maximize your investment — premium results without unexpected line-item fees.",
  },
  {
    icon: ShieldCheck,
    title: "Preventative Maintenance",
    text: "We anticipate issues before walls close, protecting your property from costly future failures.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    text: "From framing to the final coat of paint, our craftsmen focus entirely on finish quality and durability.",
  },
  {
    icon: Clock,
    title: "Reliability",
    text: "Commercial-grade organization and strict timelines — eliminating the chaos typical of residential builds.",
  },
];

const editorial = [
  { img: luxKitchen, label: "Kitchens", caption: "Bespoke layouts, premium finishes." },
  { img: luxBath, label: "Bathrooms", caption: "Spa-inspired, stone-driven design." },
  { img: luxLiving, label: "Whole-Home", caption: "Considered renovations end-to-end." },
  { img: luxExterior, label: "New Builds", caption: "Ground-up homes for Southwest Florida." },
];

function HomePage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt="Luxury beachfront home in Naples, Florida"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
          {/* Soft vignette — keeps text crisp without heavy navy wash */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)]" />
        </div>
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28 lg:py-32">
          <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-white/85 hero-text-shadow reveal-up">
            Southwest Florida
          </p>
          <div className="overflow-hidden">
            <h1
              className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-[1.02] text-white hero-text-shadow md:text-7xl lg:text-8xl clip-reveal"
              style={{ animationDelay: "120ms" }}
            >
              Premier Builder &amp; Remodeler in Naples, FL
            </h1>
          </div>
          <p
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 hero-text-shadow reveal-up md:text-lg"
            style={{ animationDelay: "260ms" }}
          >
            Paradise Homes Remodeling brings your vision to life at competitive rates — we collaborate only with the finest tradespeople in the business.
          </p>
          <div className="mt-8 reveal-up" style={{ animationDelay: "380ms" }}>
            <Link
              to="/contact"
              className="btn-gold-glow inline-flex items-center gap-3 bg-gold px-9 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-alabaster">
        <div className="mx-auto max-w-5xl px-6 py-14 text-center md:px-8 md:py-20">
          <p className="eyebrow-dark">Who We Are</p>
          <h2 className="mt-4 font-serif text-3xl text-charcoal md:text-4xl lg:text-5xl">
            Luxury craftsmanship at a better price.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-charcoal/70">
            Headquartered in Naples, Paradise Homes Remodeling is led by an established local contractor serving Southwest Florida since 2010. We combine hands-on site management with elite technical expertise to deliver high-end builds that stand the test of time.
          </p>

          {/* Credentials — staggered slide-in-left */}
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-3 divide-charcoal/10 md:divide-x">
            {credentials.map((c, i) => (
              <li
                key={c}
                className="px-2 text-xs uppercase tracking-[0.22em] text-charcoal/75 slide-in-left md:px-6"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link
              to="/about"
              className="btn-pop inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-[var(--logo-blue)] hover:border-[var(--logo-blue)]"
            >
              Learn more about us <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* What We Do — editorial image grid */}
      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow-dark">What We Do</p>
              <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl lg:text-5xl">
                Only the best <br className="hidden md:block" /> from each trade.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-charcoal/65 md:text-base">
              Nine in-house disciplines — one accountable team — applied to kitchens, baths, whole-home renovations, and ground-up builds.
            </p>
          </div>

          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {editorial.map(({ img, label, caption }, i) => (
              <div key={label} className="scale-fade" style={{ animationDelay: `${i * 110}ms` }}>
                <div className="image-zoom relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={img}
                    alt={label}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 font-serif text-lg text-charcoal">{label}</p>
                <p className="mt-1 text-sm text-charcoal/60">{caption}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="btn-pop inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-[var(--logo-blue)] hover:border-[var(--logo-blue)]"
            >
              What we have to offer <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-alabaster py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="text-center">
            <p className="eyebrow-dark">Why Choose Paradise</p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl lg:text-5xl">
              A standard you can feel.
            </h2>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="slide-in-left"
                style={{ animationDelay: `${i * 110}ms` }}
              >
                <Icon className="h-7 w-7 text-[var(--logo-blue)]" strokeWidth={1.25} />
                <h3 className="mt-5 font-serif text-xl text-charcoal">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
