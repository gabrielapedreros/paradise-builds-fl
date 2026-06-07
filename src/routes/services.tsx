import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Wrench, Hammer, Zap } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Paradise Homes Remodeling" },
      { name: "description", content: "Full-service construction and remodeling in Naples, FL: kitchens, baths, epoxy, electrical, plumbing, HVAC, and more." },
      { property: "og:title", content: "Services — Paradise Homes Remodeling" },
      { property: "og:description", content: "Specialized trades, all under one accountable roof." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const groups = [
  {
    icon: Wrench,
    eyebrow: "Structural & General Remodeling",
    title: "Whole-property transformations.",
    intro: "Complete interior and exterior transformations managed from blueprints to final walkthrough — kitchens, bathrooms, and condominium overhauls executed with precision.",
    items: ["Kitchen & Bathroom Remodeling", "Whole-Home Renovations", "Condominium Transformations", "Commercial Build-Outs"],
  },
  {
    icon: Hammer,
    eyebrow: "Master Carpentry & Finishes",
    title: "The details that define a home.",
    intro: "The finish work that defines the visual quality of the property — millwork, custom trim, premium textures, and high-durability coatings.",
    items: ["Cabinets & Custom Trim", "Crown Molding & Framing", "Drywall & Finishing", "Interior & Exterior Painting", "Epoxy Flooring"],
  },
  {
    icon: Zap,
    eyebrow: "Certified Mechanical & Electrical",
    title: "Systems handled in-house.",
    intro: "Advanced systems handled completely by our in-house licensed specialists — electrical, smart lighting, plumbing, and HVAC.",
    items: ["Full Electrical Systems (EC Licensed)", "Lutron Smart Systems", "EV Charging Stations", "Plumbing & HVAC Systems"],
  },
];

function ServicesPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-canvas-3 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="eyebrow-dark">Services</p>
            <h1 className="mt-4 max-w-4xl font-serif text-3xl text-charcoal sm:text-4xl md:text-5xl">
              Full-service construction &amp; remodeling.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              Every trade you need, managed under one accountable roof.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Service groups — text + icon cards, no stock imagery */}
      <section className="bg-canvas-4 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="space-y-10 md:space-y-14">
            {groups.map(({ icon: Icon, eyebrow, title, intro, items }, gi) => (
              <Reveal
                key={title}
                delay={gi * 80}
                className="grid gap-8 border-t border-charcoal/10 pt-10 md:grid-cols-5 md:gap-12"
              >
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3">
                    <Icon className="h-6 w-6 text-[var(--logo-blue)]" strokeWidth={1.4} />
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--logo-blue)]">{eyebrow}</p>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl text-charcoal md:text-3xl">{title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-charcoal/70">{intro}</p>
                </div>
                <ul className="md:col-span-3 grid gap-2 sm:grid-cols-2">
                  {items.map((name, ii) => (
                    <Reveal
                      as="li"
                      key={name}
                      delay={gi * 80 + ii * 70}
                      className="flex items-start gap-3 border-b border-charcoal/10 pb-2 text-sm text-charcoal/85"
                    >
                      <span className="mt-2 h-px w-4 shrink-0 bg-[var(--logo-blue)]" />
                      {name}
                    </Reveal>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-12 text-center">
              <Link
                to="/contact"
                className="btn-gold-glow inline-flex items-center gap-3 bg-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
