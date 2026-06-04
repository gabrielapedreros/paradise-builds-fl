import { createFileRoute } from "@tanstack/react-router";
import { Home, Building2, Award, Zap, ShieldCheck } from "lucide-react";
import { Layout } from "@/components/Layout";
import { CallCta } from "@/components/CallCta";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Paradise Homes Remodeling" },
      { name: "description", content: "Accuracy General Contractors, dba Paradise Homes Remodeling — a trusted Naples builder since 2010. CGC, EC, Bluetron Certified." },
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
    text: "Homeowners, HOAs, and condominiums across SWFL. Luxury new builds and full-home renovations.",
  },
  {
    icon: Building2,
    title: "Commercial",
    text: "Partnering with land developers and commercial owners on ground-up builds and full build-outs.",
  },
];

const certifications = [
  { code: "CGC", icon: Award, title: "Licensed General Contractor", text: "Florida CGC license — building Naples since 2010." },
  { code: "EC",  icon: Zap, title: "Electrical Certified", text: "In-house EC specialists across every project." },
  { code: "Bluetron", icon: ShieldCheck, title: "Bluetron Certified", text: "Specialty certification for advanced electrical systems." },
];

function AboutPage() {
  return (
    <Layout>
      <section className="bg-navy py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">About Us</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">
            Building Naples with precision and care.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/75">
            Accuracy General Contractors, doing business as Paradise Homes
            Remodeling, has been a trusted name in Southwest Florida
            construction since 2010.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 md:px-8 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Our Story</p>
        <div className="gold-divider mt-4" />
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-foreground/80">
          <p>
            For more than fifteen years, Paradise Homes Remodeling has built
            and renovated luxury residences across Naples, Florida. As a
            licensed CGC general contractor and EC, with Bluetron
            certification, we bring institutional-grade discipline to every
            project — large or small.
          </p>
          <p>
            Our work spans high-end new construction, full-home renovations,
            and commercial build-outs. We partner with homeowners, HOAs,
            condominium associations, and land developers who expect the work
            done right the first time.
          </p>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Who We Serve</p>
          <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
            Built for the people who expect more.
          </h2>
          <div className="gold-divider mt-6" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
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

      {/* Certifications – soft cream with geometric blur accents */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/60 py-24 md:py-32">
        {/* Geometric blur accents */}
        <div
          className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--gold)" }}
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--navy)" }}
        />
        {/* Subtle geometric diamond */}
        <div className="pointer-events-none absolute left-1/2 top-12 h-24 w-24 -translate-x-1/2 rotate-45 border border-gold/30" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-8">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Credentials</p>
            <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl lg:text-5xl">
              Fully licensed &amp; certified.
            </h2>
            <div className="gold-divider mx-auto mt-6" />
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {certifications.map(({ code, icon: Icon, title, text }) => (
              <div
                key={code}
                className="group relative flex flex-col items-center rounded-2xl border border-border bg-card/80 p-8 text-center shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-gold hover:shadow-xl"
              >
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-gold to-gold/70 text-gold-foreground shadow-lg">
                  <Icon className="h-6 w-6" />
                  <span className="mt-0.5 font-serif text-[10px] font-bold uppercase tracking-wider">{code}</span>
                </div>
                <h3 className="mt-6 font-serif text-lg text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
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
