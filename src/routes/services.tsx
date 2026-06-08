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
    intro: "Complete interior and exterior transformations managed from blueprints to final walkthrough.",
    items: [
      { name: "Kitchen & Bathroom Remodeling", text: "Custom layouts, premium finishes, and modern fixtures." },
      { name: "Whole-Home Renovations", text: "Structural updates, layout reconfigurations, and additions." },
      { name: "Condominium Transformations", text: "Navigating complex high-rise building codes and HOA guidelines." },
      { name: "Commercial Build-Outs", text: "Turning raw commercial spaces into functional offices or retail." },
    ],
    bg: "bg-canvas-2",
    text: "text-charcoal",
    sub: "text-charcoal/70",
    card: "border-charcoal/15 bg-white/70 text-charcoal hover:border-[var(--logo-blue)]",
  },
  {
    icon: Hammer,
    eyebrow: "Master Carpentry & Finishes",
    title: "The details that define a home.",
    intro: "The detailed finish work that defines the visual quality of the property.",
    items: [
      { name: "Cabinets & Custom Trim", text: "Custom built-ins, precision installation, and architectural millwork." },
      { name: "Crown Molding & Framing", text: "Structural wood framing and flawless decorative trim." },
      { name: "Drywall & Finishing", text: "Seamless wall repairs, replacement, and premium textures." },
      { name: "Interior & Exterior Painting", text: "High-durability coatings applied with crisp, sharp lines." },
      { name: "Epoxy Flooring", text: "Durable, high-end resin finishes for garages, patios, and commercial spaces." },
    ],
    bg: "bg-canvas-3",
    text: "text-charcoal",
    sub: "text-charcoal/75",
    card: "border-charcoal/20 bg-white/70 text-charcoal hover:border-[var(--logo-blue)]",
  },
  {
    icon: Zap,
    eyebrow: "Certified Mechanical & Electrical",
    title: "Systems handled in-house.",
    intro: "Advanced systems handled completely by our in-house licensed specialists.",
    items: [
      { name: "Full Electrical Systems (EC Licensed)", text: "Complete property rewiring, panels, and safety updates." },
      { name: "Lutron Smart Systems", text: "Premium automated lighting control and motorized shading." },
      { name: "EV Charging Stations", text: "Dedicated, high-speed electric vehicle charger installations." },
      { name: "Plumbing & HVAC Systems", text: "Full-service climate control, air conditioning, and complete pipe networks." },
    ],
    bg: "bg-canvas-4",
    text: "text-charcoal",
    sub: "text-charcoal/80",
    card: "border-charcoal/25 bg-white/80 text-charcoal hover:border-[var(--logo-blue)]",
  },
];

function ServicesPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-canvas-1 py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/60">Services</p>
            <h1 className="mt-4 max-w-4xl text-charcoal">
              Full-service construction &amp; remodeling.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              Every trade you need, managed under one accountable roof.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Three full-width category cards, alternating canvas shades */}
      {groups.map(({ icon: Icon, eyebrow, title, intro, items, bg, text, sub, card }) => (
        <section key={title} className={`${bg} py-9 md:py-12`}>
          <div className="mx-auto max-w-7xl px-6 md:px-8">
            <div className="grid gap-10 md:grid-cols-5 md:gap-14">
              <Reveal className="md:col-span-2">
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-[var(--logo-blue)]" strokeWidth={1.5} />
                  <p className={`text-[11px] uppercase tracking-[0.28em] ${sub}`}>{eyebrow}</p>
                </div>
                <h2 className={`mt-4  ${text}`}>{title}</h2>
                <p className={`mt-4 max-w-md text-base leading-relaxed ${sub}`}>{intro}</p>
              </Reveal>
              <div className="md:col-span-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {items.map(({ name, text: itemText }, ii) => (
                    <Reveal
                      key={name}
                      from="right"
                      delay={ii * 120}
                      className={`rounded-xl border px-4 py-3 sm:px-5 sm:py-4 transition-colors ${card}`}
                    >
                      <h3 className="text-sm sm:text-base font-semibold">{name}</h3>
                      <p className={`mt-1 text-xs sm:text-sm leading-relaxed ${sub}`}>{itemText}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-canvas-4 pb-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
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
