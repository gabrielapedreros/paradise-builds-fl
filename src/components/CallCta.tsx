import { Link } from "@tanstack/react-router";
import { Phone, CalendarDays } from "lucide-react";

export function CallCta() {
  return (
    <section className="relative bg-navy">
      {/* Top + bottom gold accents to separate from neighboring navy sections (footer/hero) */}
      <div className="section-divider-gold" />
      <div className="mx-auto max-w-7xl px-6 py-16 text-center md:px-8 md:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
          Better Prices · Better Builds
        </p>
        <h2 className="mt-4 font-serif text-3xl text-white md:text-5xl">
          Ready to start your project?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-white/70">
          Call us today or book an in-person appointment at your property.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href="tel:+12393982136"
            className="btn-gold-glow inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground"
          >
            <Phone className="h-4 w-4" /> Call (239) 398-2136
          </a>
          <Link
            to="/contact"
            className="btn-pop inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
          >
            <CalendarDays className="h-4 w-4" /> Book appointment
          </Link>
        </div>
      </div>
      <div className="section-divider-gold" />
    </section>
  );
}
