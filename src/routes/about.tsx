import { createFileRoute, Link } from "@tanstack/react-router";
import { Home, Building2, Award, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Paradise Homes Remodeling" },
      { name: "description", content: "Accuracy General Contractors, dba Paradise Homes Remodeling — a trusted Naples builder since 2010. CGC, EC, Lutron Certified." },
      { property: "og:title", content: "About Paradise Homes Remodeling" },
      { property: "og:description", content: "Building Naples with precision and care since 2010." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const serves = [
  { icon: Home, title: "Residential", text: "Partnering with homeowners, interior decorators, and community associations on custom updates and complete renovations." },
  { icon: Building2, title: "Commercial", text: "Collaborating with investors and land developers on reliable ground-up builds and structural transformations." },
];

const certifications = [
  { code: "CGC", icon: Award, title: "Licensed General Contractor", text: "Florida CGC license — building Naples since 2010." },
  { code: "EC", icon: Zap, title: "Licensed Electrician", text: "In-house EC specialists across every project." },
  { code: "Lutron", icon: ShieldCheck, title: "Lutron Certified", text: "Specialty certification for advanced electrical systems." },
];

function AboutPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-canvas-1 py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="eyebrow-dark">About</p>
            <h1 className="mt-4 max-w-4xl text-charcoal">
              Building Naples with precision &amp; care.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/70">
              We combine elite technical licenses, hands-on site management, and a dedicated network of master craftsmen to handle your entire project seamlessly from start to finish.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Story — heading reveals first, paragraph reveals on scroll */}
      <section className="bg-canvas-2 py-8 md:py-10">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:gap-16 md:px-8">
          <Reveal>
            <p className="eyebrow-dark">Our Story</p>
            <h2 className="mt-3 text-charcoal">
              Sixteen years building Southwest Florida.
            </h2>
          </Reveal>
          <Reveal delay={700} className="space-y-4 text-base leading-relaxed text-charcoal/80">
            <p>
              Founded in 2010, Paradise Homes Remodeling has built and renovated premium properties across Southwest Florida for over 16 years. Originally established under our corporate entity, Accuracy General Contractors, we evolved into Paradise Homes Remodeling to better reflect our core passion: delivering high-end, turnkey residential and commercial transformations.
            </p>
            <p>
              We bring a rare level of technical expertise to the field. As a dual-licensed Certified General Contractor (CGC) and Certified Electrical Contractor (EC), we manage every trade under one accountable team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-canvas-3 py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow-dark">Who We Serve</p>
              <h2 className="mt-3 text-charcoal">
                Helping you build, renovate, and update your space.
              </h2>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            {serves.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} from="right" delay={i * 120} className="border border-charcoal/10 bg-white p-3.5 sm:p-5">
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-[var(--logo-blue)]" strokeWidth={1.4} />
                  <h3 className="text-sm sm:text-base text-charcoal">{title}</h3>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-charcoal/70">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials — mid-teal block, gold-accented */}
      <section className="bg-canvas-5 py-10 md:py-14">
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <Reveal>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">★ Credentials</p>
              <h2 className="mt-3 text-white">
                Fully licensed &amp; certified.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
                Every project backed by elite, in-house technical licenses.
              </p>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-3">
            {certifications.map(({ code, icon: Icon, title, text }, i) => (
              <Reveal
                key={code}
                from="right"
                delay={i * 110}
                className="group relative overflow-hidden rounded-lg border border-white/15 bg-[#104b66]/40 p-3.5 sm:p-5 transition-all hover:-translate-y-1 hover:border-[var(--gold)] hover:bg-[#104b66]/55"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-[var(--gold)]/20 ring-1 ring-[var(--gold)]/50 transition-transform group-hover:scale-110">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-[var(--gold)]" strokeWidth={1.6} />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">{code}</span>
                </div>
                <h3 className="mt-3 text-sm sm:text-base text-white">{title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/85">{text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-8">
              <Link
                to="/services"
                className="btn-pop inline-flex items-center gap-2 border-b border-[var(--gold)] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold)] hover:opacity-90"
              >
                Check out our services <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
