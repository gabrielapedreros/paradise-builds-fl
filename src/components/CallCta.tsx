import { Link } from "@tanstack/react-router";
import { Phone, CalendarDays } from "lucide-react";

export function CallCta() {
  return (
    <section className="relative isolate overflow-hidden border-y border-border bg-gradient-to-b from-background to-secondary/70">
      {/* Soft gold orb accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--gold)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--navy)" }}
      />

      <div className="relative mx-auto max-w-5xl px-6 py-20 text-center md:px-8 md:py-24">
        <p className="eyebrow-dark">Better Prices · Better Builds</p>
        <h2 className="mt-5 font-serif text-3xl text-navy md:text-5xl">
          Ready to start your project?
        </h2>
        <div className="gold-divider mx-auto mt-6" />
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-foreground/75">
          Call us today or book an in-person appointment at your property.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="tel:+12393982136"
            className="btn-gold-glow inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground"
          >
            <Phone className="h-4 w-4" /> Call (239) 398-2136
          </a>
          <Link
            to="/contact"
            className="btn-pop inline-flex items-center gap-2 rounded-full border border-navy/25 bg-card px-7 py-3.5 text-sm font-semibold text-navy hover:border-navy"
          >
            <CalendarDays className="h-4 w-4" /> Book appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
