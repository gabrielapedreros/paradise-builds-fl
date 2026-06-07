import { createFileRoute, Link } from "@tanstack/react-router";
import { Home, Building2, Award, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import aboutPortrait from "@/assets/about-portrait.jpg";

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
  { code: "EC", icon: Zap, title: "Licensed Electrician", text: "In-house EC specialists across every project." },
  { code: "Lutron", icon: ShieldCheck, title: "Lutron Certified", text: "Specialty certification for advanced electrical systems." },
];

function AboutPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="eyebrow-dark">About</p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl text-charcoal md:text-6xl lg:text-7xl">
            Building Naples with precision &amp; care.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-charcoal/70">
            We combine elite technical licenses, hands-on site management, and a dedicated network of master craftsmen to handle your entire project seamlessly from start to finish.
          </p>
        </div>
      </section>

      {/* Our Story — split 50/50 with parallax-feel image */}
      <section className="bg-alabaster py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:gap-20 md:px-8">
          <div className="relative h-[520px] overflow-hidden md:h-[640px]">
            <img
              src={aboutPortrait}
              alt="Paradise Homes Remodeling team reviewing project plans"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="eyebrow-dark">Our Story</p>
            <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl">
              Sixteen years building Southwest Florida.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/75">
              <p>
                Founded in 2010, Paradise Homes Remodeling has built and renovated premium properties across Southwest Florida for over 16 years. Originally established under our corporate entity, Accuracy General Contractors, we evolved the company into Paradise Homes Remodeling to better reflect our core passion: delivering high-end, turnkey residential and commercial transformations.
              </p>
              <p>
                We bring a rare level of technical expertise to the field. As a dual-licensed Certified General Contractor (CGC) and Certified Electrical Contractor (EC), we manage every trade under one accountable team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow-dark">Who We Serve</p>
            <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl">
              Helping you build, renovate, and update your space.
            </h2>
          </div>

          <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
            {serves.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-7 w-7 text-[var(--logo-blue)]" strokeWidth={1.25} />
                <h3 className="mt-6 font-serif text-3xl text-charcoal">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials — minimal horizontal row with vertical dividers */}
      <section className="bg-alabaster py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="text-center">
            <p className="eyebrow-dark">Credentials</p>
            <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl">
              Fully licensed &amp; certified.
            </h2>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-charcoal/10">
            {certifications.map(({ code, icon: Icon, title, text }) => (
              <div
                key={code}
                className="flex flex-col items-start px-2 md:px-10"
              >
                <span className="text-xs uppercase tracking-[0.32em] text-[var(--logo-blue)]">{code}</span>
                <Icon className="mt-6 h-7 w-7 text-charcoal" strokeWidth={1.25} />
                <h3 className="mt-5 font-serif text-2xl text-charcoal">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/services"
              className="btn-pop inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-[var(--logo-blue)] hover:border-[var(--logo-blue)]"
            >
              Check out our services <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
