import { Link } from "@tanstack/react-router";
import { Phone, CalendarDays } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function CallCta() {
  return (
    <section className="bg-canvas-6">
      <div className="mx-auto max-w-4xl px-6 py-10 text-center md:px-8 md:py-14">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-charcoal/70">Better Prices · Better Builds</p>
          <h2 className="mt-3 font-serif text-2xl text-charcoal md:text-4xl">
            Ready to start your project?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-charcoal/80">
            Call us today, or book an in-person appointment at your property.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+12393982136"
              className="btn-gold-glow pulse-glow inline-flex items-center gap-2 bg-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-foreground"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <Link
              to="/contact"
              className="btn-pop inline-flex items-center gap-2 border border-charcoal px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-white"
            >
              <CalendarDays className="h-4 w-4" /> Book Appointment
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
