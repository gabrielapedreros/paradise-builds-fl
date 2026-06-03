import { createFileRoute } from "@tanstack/react-router";
import { Ruler, ShieldCheck, Globe2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { CallCta } from "@/components/CallCta";
import { services } from "@/lib/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Paradise Homes Remodeling" },
      { name: "description", content: "Full-service construction and remodeling in Naples, FL: kitchens, baths, epoxy, electrical, plumbing, HVAC, and more." },
      { property: "og:title", content: "Services — Paradise Homes Remodeling" },
      { property: "og:description", content: "Nine in-house trades. One accountable team." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const whyUs = [
  { icon: Ruler, title: "Blueprint-Level Precision", text: "Skilled tradespeople and meticulous attention to every detail." },
  { icon: ShieldCheck, title: "Preventative Maintenance Focus", text: "We catch problems before they happen — built right the first time." },
  { icon: Globe2, title: "Bilingual Team", text: "Clear, friendly communication in English and Spanish." },
];

function ServicesPage() {
  return (
    <Layout>
      <section className="bg-navy py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold">What We Do</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">
            Full-Service Construction & Remodeling
          </h1>
          <p className="mt-5 max-w-xl text-white/70">
            Every trade you need, managed under one accountable roof.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, icon: Icon }) => (
            <div key={title} className="group rounded-lg border border-border bg-card p-7 transition hover:border-gold hover:shadow-md">
              <Icon className="h-8 w-8 text-gold" />
              <h3 className="mt-5 font-serif text-xl text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <SectionHeading eyebrow="Why Choose Us" title="The Paradise difference" center />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {whyUs.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-border bg-card p-8 text-center shadow-sm">
                <Icon className="mx-auto h-9 w-9 text-gold" />
                <h3 className="mt-4 font-serif text-xl text-navy">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallCta />
    </Layout>
  );
}
