import { createFileRoute, Link } from "@tanstack/react-router";
import { Home, Building2, Award, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";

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
  {
    icon: Home,
    title: "Residential",
    text: "Partnering with homeowners, interior decorators, and community associations on custom updates and complete renovations.",
  },
  {
    icon: Building2,
    title: "Commercial",
    text: "Collaborating with investors and land developers on reliable ground-up builds and structural transformations.",
  },
];

const certifications = [
  { code: "CGC", icon: Award, title: "Licensed General Contractor", text: "Florida CGC license — building Naples since 2010." },
  { code: "EC",  icon: Zap, title: "Electrical Certified", text: "In-house EC specialists across every project." },
  { code: "Lutron", icon: ShieldCheck, title: "Lutron Certified", text: "Specialty certification for advanced electrical systems." },
];

function AboutPage() {
  return (
    <Layout>
      <section className="bg-navy py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="eyebrow-light">About Us</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">
            Building Naples with precision and care.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            We combine elite technical licenses, hands-on site management, and a dedicated network of master craftsmen to handle your entire project seamlessly from start to finish.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14 md:px-8 md:py-20">
        <p className="eyebrow-dark">Our Story</p>
        <div className="gold-divider mt-4" />
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/80">
          <p>
            Founded in 2010, Paradise Homes Remodeling has built and renovated premium properties across Southwest Florida for over 16 years. Originally established under our corporate entity, Accuracy General Contractors, we evolved the company into Paradise Homes Remodeling to better reflect our core passion: delivering high-end, turnkey residential and commercial transformations.
          </p>
          <p>
            We bring a rare level of technical expertise to the field. As a dual-licensed Certified General Contractor (CGC) and Certified Electrical Contractor (EC), we manage every trade under one accountable team.
          </p>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-secondary/40 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="eyebrow-dark">Who We Serve</p>
          <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
            Helping you build, renovate, and update your space.
          </h2>
          <div className="gold-divider mt-5" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {serves.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-7 shadow-sm transition hover:border-gold hover:shadow-md hover:-translate-y-1"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="mt-5 font-serif text-xl text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/60 py-16 md:py-24">
        <div
          className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--logo-blue)" }}
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--navy)" }}
        />

        <div className="relative mx-auto max-w-7xl px-6 md:px-8">
          <div className="text-center">
            <p className="eyebrow-dark">Credentials</p>
            <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl lg:text-5xl">
              Fully licensed &amp; certified.
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {certifications.map(({ code, icon: Icon, title, text }) => (
              <div
                key={code}
                className="group relative flex flex-col items-center rounded-2xl border border-border bg-card/90 p-7 text-center shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-gold hover:shadow-xl"
              >
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-gold to-gold/70 text-gold-foreground shadow-lg">
                  <Icon className="h-6 w-6" />
                  <span className="mt-0.5 font-serif text-[10px] font-bold uppercase tracking-wider">{code}</span>
                </div>
                <h3 className="mt-5 font-serif text-lg text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="btn-pop inline-flex items-center gap-2 rounded-full border border-navy/20 bg-card px-7 py-3.5 text-sm font-semibold text-navy hover:border-gold hover:text-gold"
            >
              Learn More About Our Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
}
