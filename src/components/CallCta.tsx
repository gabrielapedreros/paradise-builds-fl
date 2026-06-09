import { Link } from "@tanstack/react-router";
import { Phone, ArrowRight } from "lucide-react";
import bgImage from "@/assets/lux-living.jpg";

export function CallCta() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={bgImage}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-black/80 via-black/65 to-black/85" />
      <div className="mx-auto max-w-5xl px-6 py-20 md:px-8 md:py-28 lg:py-36 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">Better Builds · Better Prices</p>
        <h2 className="mt-4 font-display text-white">
          Ready to start your project?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80">
          Call us today, or book an in-person appointment at your property.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <a
            href="tel:+12393982136"
            className="btn-gold-glow pulse-glow inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-foreground"
          >
            <Phone className="h-4 w-4" /> Call (239) 398-2136
          </a>
          <Link
            to="/contact"
            className="story-link inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-white"
          >
            Book an appointment <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
