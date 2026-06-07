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
    bg: "bg-canvas-2",
    text: "text-charcoal",
    sub: "text-charcoal/70",
    pill: "border-charcoal/15 bg-white/70 text-charcoal hover:border-[var(--logo-blue)]",
  },
  {
    icon: Hammer,
    eyebrow: "Master Carpentry & Finishes",
    title: "The details that define a home.",
    intro: "The finish work that defines the visual quality of the property — millwork, custom trim, premium textures, and high-durability coatings.",
    items: ["Cabinets & Custom Trim", "Crown Molding & Framing", "Drywall & Finishing", "Interior & Exterior Painting", "Epoxy Flooring"],
    bg: "bg-canvas-3",
    text: "text-charcoal",
    sub: "text-charcoal/75",
    pill: "border-charcoal/20 bg-white/70 text-charcoal hover:border-[var(--logo-blue)]",
  },
  {
    icon: Zap,
    eyebrow: "Certified Mechanical & Electrical",
    title: "Systems handled in-house.",
    intro: "Advanced systems handled completely by our in-house licensed specialists — electrical, smart lighting, plumbing, and HVAC.",
    items: ["Full Electrical Systems (EC Licensed)", "Lutron Smart Systems", "EV Charging Stations", "Plumbing & HVAC Systems"],
    bg: "bg-canvas-4",
    text: "text-charcoal",
    sub: "text-charcoal/80",
    pill: "border-charcoal/25 bg-white/80 text-charcoal hover:border-[var(--logo-blue)]",
  },
];

function ServicesPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-canvas-1 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/60">Services</p>
            <h1 className="mt-4 max-w-4xl text-3xl font-bold text-charcoal sm:text-4xl md:text-5xl">
              Full-service construction &amp; remodeling.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              Every trade you need, managed under one accountable roof.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Three full-width category cards, alternating canvas shades */}
      {groups.map(({ icon: Icon, eyebrow, title, intro, items, bg, text, sub, pill }) => (
        <section key={title} className={`${bg} py-12 md:py-16`}>
          <div className="mx-auto max-w-7xl px-6 md:px-8">
            <Reveal className="grid gap-10 md:grid-cols-5 md:gap-14">
              <div className="md:col-span-2">
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-[var(--logo-blue)]" strokeWidth={1.5} />
                  <p className={`text-[11px] uppercase tracking-[0.28em] ${sub}`}>{eyebrow}</p>
                </div>
                <h2 className={`mt-4 text-3xl font-bold md:text-4xl ${text}`}>{title}</h2>
                <p className={`mt-4 max-w-md text-base leading-relaxed ${sub}`}>{intro}</p>
              </div>
              <div className="md:col-span-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {items.map((name, ii) => (
                    <Reveal
                      key={name}
                      delay={ii * 100}
                      className={`rounded-full border px-5 py-3 text-sm font-medium transition-colors ${pill}`}
                    >
                      {name}
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-canvas-4 pb-14">
        <div className="mx-auto max-w-7xl px-6 text-center md:px-8">
          <Reveal>
            <Link
              to="/contact"
              className="btn-gold-glow inline-flex items-center gap-3 bg-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
