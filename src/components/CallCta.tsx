import { Link } from "@tanstack/react-router";
import { Phone, CalendarDays } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function CallCta() {
  return (
    <section className="bg-canvas-2">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-8 md:py-12">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-charcoal/70">Better Prices · Better Builds</p>
          <h2 className="mt-2 text-charcoal">
            Ready to start your project?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal/70">
            Call us today, or book an in-person appointment at your property.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="tel:+12393982136"
              className="btn-gold-glow pulse-glow inline-flex items-center gap-2 bg-gold px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-foreground"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <Link
              to="/contact"
              className="btn-pop inline-flex items-center gap-2 border border-charcoal/60 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-white"
            >
              <CalendarDays className="h-4 w-4" /> Book Appointment
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
