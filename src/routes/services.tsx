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
    eyebrow: "Remodeling & General Construction",
    title: "Whole-property remodels.",
    intro: "Complete remodels inside and out, managed from the first plan to the final walkthrough.",
    items: [
      { name: "Kitchen & Bathroom Remodeling", text: "New layouts, quality finishes, and modern fixtures." },
      { name: "Whole-Home Renovations", text: "Layout changes, structural updates, and additions." },
      { name: "Condo Remodels", text: "We handle high-rise building codes and HOA rules for you." },
      { name: "Commercial Build-Outs", text: "Turning empty commercial space into a working office or store." },
    ],
    bg: "bg-canvas-2",
    text: "text-charcoal",
    sub: "text-charcoal/70",
    card: "border-charcoal/15 bg-white/70 text-charcoal hover:border-[var(--logo-blue)]",
  },
  {
    icon: Hammer,
    eyebrow: "Carpentry & Finishes",
    title: "The details that make a home feel finished.",
    intro: "The finish work that gives your home its look and feel.",
    items: [
      { name: "Cabinets & Custom Trim", text: "Built-ins, precise installs, and custom millwork." },
      { name: "Crown Molding & Framing", text: "Solid wood framing and clean, sharp trim." },
      { name: "Drywall & Finishing", text: "Smooth wall repairs, replacement, and clean textures." },
      { name: "Interior & Exterior Painting", text: "Durable paint applied with clean, sharp lines." },
      { name: "Epoxy Flooring", text: "Tough, good-looking epoxy floors for garages, patios, and shops." },
    ],
    bg: "bg-canvas-3",
    text: "text-charcoal",
    sub: "text-charcoal/75",
    card: "border-charcoal/20 bg-white/70 text-charcoal hover:border-[var(--logo-blue)]",
  },
  {
    icon: Zap,
    eyebrow: "Electrical, Plumbing & HVAC",
    title: "All your systems, handled in-house.",
    intro: "Electrical, plumbing, and HVAC handled by our own licensed team.",
    items: [
      { name: "Full Electrical (EC Licensed)", text: "Rewiring, new panels, and safety upgrades for any property." },
      { name: "Lutron Smart Lighting", text: "Smart lighting controls and motorized shades." },
      { name: "EV Charging Stations", text: "Home and business EV charger installs." },
      { name: "Plumbing & HVAC", text: "Air conditioning, heating, and full plumbing — install and repair." },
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
              Every trade you need, handled by one team you can hold accountable.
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
