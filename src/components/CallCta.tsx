import { Link } from "@tanstack/react-router";
import { Phone, CalendarDays } from "lucide-react";
import logo from "@/assets/paradise-logo.jpg.asset.json";

export function CallCta() {
  return (
    <section className="relative isolate overflow-hidden border-y border-border">
      {/* Blurred logo backdrop */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={logo.url}
          alt=""
          className="h-full w-full object-cover opacity-40 blur-2xl scale-125"
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-14 text-center md:px-8 md:py-20">
        <p className="eyebrow-dark">Better Prices · Better Builds</p>
        <h2 className="mt-4 font-serif text-3xl text-navy md:text-5xl">
          Ready to start your project?
        </h2>
        <div className="gold-divider mx-auto mt-5" />
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-foreground/80">
          Call us today or book an in-person appointment at your property.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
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
            <CalendarDays className="h-4 w-4" /> Book Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
