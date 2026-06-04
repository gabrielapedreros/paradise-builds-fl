import { createFileRoute } from "@tanstack/react-router";
import { Home, Building2, Award, Zap } from "lucide-react";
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
  {
    icon: Award,
    title: "Licensed CGC",
    text: "General Contractor since 2010.",
  },
  {
    icon: Zap,
    title: "EC · Bluetron Certified",
    text: "Electrical certified specialists.",
  },
];

function AboutPage() {
  return (
    <Layout showReviews={false}>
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
                className="rounded-2xl border border-border bg-card p-7 shadow-sm transition hover:border-gold hover:shadow-md"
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

      <CallCta />
    </Layout>
  );
}
