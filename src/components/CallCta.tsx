import { Link } from "@tanstack/react-router";
import { Phone, CalendarDays } from "lucide-react";

export function CallCta() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-4xl px-6 py-12 text-center md:px-8 md:py-16">
        <p className="eyebrow-dark">Better Prices · Better Builds</p>
        <h2 className="mt-4 font-serif text-3xl text-charcoal md:text-5xl">
          Ready to start your project?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal/70 md:text-base">
          Call us today, or book an in-person appointment at your property.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href="tel:+12393982136"
            className="btn-gold-glow pulse-glow inline-flex items-center gap-2 bg-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground"
          >
            <Phone className="h-4 w-4" /> Call (239) 398-2136
          </a>
          <Link
            to="/contact"
            className="btn-pop inline-flex items-center gap-2 border border-charcoal px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-white"
          >
            <CalendarDays className="h-4 w-4" /> Book Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
