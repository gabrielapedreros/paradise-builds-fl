import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Hammer, Paintbrush, Zap } from "lucide-react";
import { Layout } from "@/components/Layout";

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
    icon: Hammer,
    title: "Structural & General Remodeling",
    intro: "Complete interior and exterior transformations managed from blueprints to final walkthrough.",
    items: [
      ["Kitchen & Bathroom Remodeling", "Custom layouts, premium finishes, and modern fixtures."],
      ["Whole-Home Renovations", "Structural updates, layout reconfigurations, and additions."],
      ["Condominium Transformations", "Navigating complex high-rise building codes and HOA guidelines."],
      ["Commercial Build-Outs", "Turning raw commercial spaces into functional offices or retail."],
    ],
  },
  {
    icon: Paintbrush,
    title: "Master Carpentry & Finishes",
    intro: "The detailed finish work that defines the visual quality of the property.",
    items: [
      ["Cabinets & Custom Trim", "Custom built-ins, precision installation, and architectural millwork."],
      ["Crown Molding & Framing", "Structural wood framing and flawless decorative trim."],
      ["Drywall & Finishing", "Seamless wall repairs, replacement, and premium textures."],
      ["Interior & Exterior Painting", "High-durability coatings applied with crisp, sharp lines."],
      ["Epoxy Flooring", "Durable, high-end resin finishes for garages, patios, and commercial spaces."],
    ],
  },
  {
    icon: Zap,
    title: "Certified Mechanical & Electrical",
    intro: "Advanced systems handled completely by our in-house licensed specialists.",
    items: [
      ["Full Electrical Systems (EC Licensed)", "Complete property rewiring, panels, and safety updates."],
      ["Lutron Smart Systems", "Premium automated lighting control and motorized shading."],
      ["EV Charging Stations", "Dedicated, high-speed electric vehicle charger installations."],
      ["Plumbing & HVAC Systems", "Full-service climate control, air conditioning, and complete pipe networks."],
    ],
  },
];

function ServicesPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-16 text-white md:py-24">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--gold)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold float-up">Services</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl float-up" style={{ animationDelay: "80ms" }}>
            Full-Service Construction &amp; Remodeling
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80 float-up" style={{ animationDelay: "160ms" }}>
            Every trade you need, managed under one accountable roof.
          </p>
        </div>
      </section>

      {/* Our Specialized Trades */}
      <section className="bg-secondary/40 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="text-center">
            <p className="eyebrow-dark">Our Specialized Trades</p>
            <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl lg:text-5xl">
              Built smarter. Finished better.
            </h2>
            <div className="gold-divider mx-auto mt-5" />
          </div>

          <div className="mt-12 space-y-8">
            {groups.map(({ icon: Icon, title, intro, items }, gi) => (
              <div
                key={title}
                className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm md:p-10 float-up"
                style={{ animationDelay: `${gi * 80}ms` }}
              >
                <div className="flex items-start gap-5">
                  <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold/70 text-gold-foreground shadow-md">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl text-navy md:text-3xl">{title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">{intro}</p>
                  </div>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  {items.map(([name, desc]) => (
                    <div
                      key={name}
                      className="group rounded-2xl border border-border/70 bg-background p-5 transition hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
                    >
                      <p className="font-serif text-lg text-navy">{name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="btn-gold-glow inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
}
