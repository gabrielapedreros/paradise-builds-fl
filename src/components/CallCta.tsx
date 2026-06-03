import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

export function CallCta({
  title = "Ready to start your project?",
  subtitle = "Free estimates. Honest timelines. Built to last.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-navy">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between md:px-8 md:py-16">
        <div>
          <h2 className="font-serif text-3xl text-white md:text-4xl">{title}</h2>
          <p className="mt-2 text-white/70">{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="tel:+12393982136"
            className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground shadow transition hover:brightness-95"
          >
            <Phone className="h-4 w-4" /> Call 239-398-2136
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Get a Free Estimate
          </Link>
        </div>
      </div>
    </section>
  );
}
