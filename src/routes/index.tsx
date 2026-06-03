import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Clock, Languages, Phone } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { CallCta } from "@/components/CallCta";
import { services } from "@/lib/services";
import heroImg from "@/assets/hero-beach-home.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paradise Homes Remodeling — Luxury Home Builder in Naples, FL" },
      { name: "description", content: "Southwest Florida's premier luxury home builder and remodeler. Serving Naples and SWFL for 15+ years. Call 239-398-2136." },
      { property: "og:title", content: "Paradise Homes Remodeling" },
      { property: "og:description", content: "Luxury builds and remodels in Naples, FL." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const trustBadges = [
  { icon: ShieldCheck, title: "Licensed & Insured", text: "CGC + EC, fully insured." },
  { icon: Clock, title: "15+ Years Experience", text: "Trusted across SWFL since 2010." },
  { icon: Languages, title: "Bilingual Team", text: "English & Spanish, start to finish." },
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
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Naples · Southwest Florida
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl lg:text-7xl">
            Southwest Florida's Premier Luxury Home Builder & Remodeler
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Serving Naples, FL and SWFL for over 15 years — from full custom
            builds to whole-home renovations.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground shadow-lg transition hover:brightness-95"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+12393982136"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> Call 239-398-2136
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About"
              title="Built on craft. Trusted for 15+ years."
              description="Paradise Homes Remodeling is a licensed General Contractor and Electrical Contractor based in Naples, Florida. We build and renovate luxury homes for homeowners, HOAs, condominiums, and commercial developers across Southwest Florida."
            />
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold"
            >
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {trustBadges.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-lg border border-border bg-card p-6 text-center shadow-sm"
              >
                <Icon className="mx-auto h-7 w-7 text-gold" />
                <h3 className="mt-3 font-serif text-base text-navy">{title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Full-Service Construction & Remodeling"
            description="Nine in-house trades, one accountable team."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="group rounded-lg border border-border bg-card p-6 transition hover:border-gold hover:shadow-md"
              >
                <Icon className="h-7 w-7 text-gold" />
                <h3 className="mt-4 font-serif text-lg text-navy">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold"
            >
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Gallery"
          title="Our Work"
          description="A look at the homes and spaces we've crafted across SWFL."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex aspect-[4/3] items-center justify-center rounded-lg border border-border bg-gradient-to-br from-secondary to-accent/50 text-sm text-muted-foreground"
            >
              Photos coming soon
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold"
          >
            View the full gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CallCta
        title="Get Your Free Estimate"
        subtitle="Call or schedule an on-site visit — we respond fast."
      />
    </Layout>
  );
}
