import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Clock, Languages, Award, MapPin, Wrench } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { CallCta } from "@/components/CallCta";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Paradise Homes Remodeling" },
      { name: "description", content: "Licensed General Contractor (CGC) and Electrical Contractor (EC) serving Naples and SWFL for 15+ years." },
      { property: "og:title", content: "About Paradise Homes Remodeling" },
      { property: "og:description", content: "Licensed luxury builder in Naples, FL. CGC, EC, Bluetron Certified." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const badges = [
  { icon: ShieldCheck, title: "Licensed & Insured", text: "CGC General Contractor + EC Electrical Contractor." },
  { icon: Clock, title: "15+ Years Experience", text: "Building in SWFL since 2010." },
  { icon: Languages, title: "Bilingual Team", text: "Clear communication in English and Spanish." },
];

const credentials = [
  { icon: Award, label: "Certified General Contractor (CGC)", year: "Since 2010" },
  { icon: Wrench, label: "Electrical Contractor (EC) · Bluetron Certified" },
  { icon: MapPin, label: "Based in Naples · Serving all of Southwest Florida" },
];

function AboutPage() {
  return (
    <Layout>
      <section className="bg-navy py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold">About Us</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">
            A family of craftsmen building Paradise — one home at a time.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <SectionHeading eyebrow="Our Story" title="Paradise Homes Remodeling" />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/80">
              <p>
                For more than 15 years, Paradise Homes Remodeling has built and
                renovated luxury homes across Naples and Southwest Florida. As a
                licensed General Contractor since 2010 and a certified Electrical
                Contractor, we manage every trade in-house — from framing and
                drywall to plumbing, HVAC, and full electrical.
              </p>
              <p>
                We serve homeowners, HOAs, condominium associations, and land
                developers — bringing the same blueprint-level precision to every
                project, whether it's a single bathroom remodel or a custom new
                build. Our bilingual team makes the process smooth for English
                and Spanish-speaking clients alike.
              </p>
            </div>

            <ul className="mt-10 space-y-4">
              {credentials.map(({ icon: Icon, label, year }) => (
                <li key={label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-medium text-navy">{label}</p>
                    {year && <p className="text-xs text-muted-foreground">{year}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 lg:col-span-2">
            {badges.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <Icon className="h-7 w-7 text-gold" />
                <h3 className="mt-3 font-serif text-lg text-navy">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallCta />
    </Layout>
  );
}
