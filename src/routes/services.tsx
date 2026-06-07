import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import luxKitchen from "@/assets/lux-kitchen.jpg";
import luxBath from "@/assets/lux-bath.jpg";
import luxLiving from "@/assets/lux-living.jpg";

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
    image: luxKitchen,
    eyebrow: "Structural & General Remodeling",
    title: "Whole-property transformations.",
    intro: "Complete interior and exterior transformations managed from blueprints to final walkthrough — kitchens, bathrooms, and condominium overhauls executed with precision.",
    items: [
      "Kitchen & Bathroom Remodeling",
      "Whole-Home Renovations",
      "Condominium Transformations",
      "Commercial Build-Outs",
    ],
  },
  {
    image: luxLiving,
    eyebrow: "Master Carpentry & Finishes",
    title: "The details that define a home.",
    intro: "The finish work that defines the visual quality of the property — millwork, custom trim, premium textures, and high-durability coatings.",
    items: [
      "Cabinets & Custom Trim",
      "Crown Molding & Framing",
      "Drywall & Finishing",
      "Interior & Exterior Painting",
      "Epoxy Flooring",
    ],
  },
  {
    image: luxBath,
    eyebrow: "Certified Mechanical & Electrical",
    title: "Systems handled in-house.",
    intro: "Advanced systems handled completely by our in-house licensed specialists — electrical, smart lighting, plumbing, and HVAC.",
    items: [
      "Full Electrical Systems (EC Licensed)",
      "Lutron Smart Systems",
      "EV Charging Stations",
      "Plumbing & HVAC Systems",
    ],
  },
];

function ServicesPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="eyebrow-dark">Services</p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl text-charcoal md:text-6xl lg:text-7xl">
            Full-service construction &amp; remodeling.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal/70">
            Every trade you need, managed under one accountable roof.
          </p>
        </div>
      </section>

      {/* Z-pattern editorial rows */}
      <section className="bg-alabaster">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
          <div className="space-y-24 md:space-y-36">
            {groups.map(({ image, eyebrow, title, intro, items }, gi) => {
              const reversed = gi % 2 === 1;
              return (
                <div
                  key={title}
                  className="grid items-center gap-10 md:grid-cols-2 md:gap-20 reveal-up"
                  style={{ animationDelay: `${gi * 80}ms` }}
                >
                  <div
                    className={`image-zoom relative aspect-[4/5] w-full overflow-hidden ${
                      reversed ? "md:order-2" : ""
                    }`}
                  >
                    <img
                      src={image}
                      alt={title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className={reversed ? "md:order-1" : ""}>
                    <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--logo-blue)]">
                      {eyebrow}
                    </p>
                    <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl">
                      {title}
                    </h2>
                    <p className="mt-6 text-base leading-relaxed text-charcoal/70">{intro}</p>
                    <ul className="mt-8 space-y-3">
                      {items.map((name) => (
                        <li
                          key={name}
                          className="flex items-start gap-3 border-b border-charcoal/10 pb-3 text-sm text-charcoal/85"
                        >
                          <span className="mt-2 h-px w-4 shrink-0 bg-[var(--logo-blue)]" />
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-20 text-center">
            <Link
              to="/contact"
              className="btn-gold-glow inline-flex items-center gap-3 bg-gold px-9 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
