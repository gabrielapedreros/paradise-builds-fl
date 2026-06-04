import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Michael R.",
    location: "Naples, FL",
    text: "Paradise remodeled our entire kitchen and primary bath. Impeccable craftsmanship and finished ahead of schedule.",
  },
  {
    name: "Sofia G.",
    location: "Bonita Springs",
    text: "Professional, bilingual, and easy to work with. They treated our home like it was their own.",
  },
  {
    name: "David & Karen L.",
    location: "Marco Island",
    text: "From blueprints to final walkthrough, every detail was handled. Truly a luxury experience.",
  },
  {
    name: "Anthony P.",
    location: "Naples, FL",
    text: "Best contractor we've used in Naples. Honest pricing, no surprises, beautiful results.",
  },
  {
    name: "Maria C.",
    location: "Estero, FL",
    text: "Our whole-home remodel exceeded expectations. The electrical and finish work are flawless.",
  },
];

function Card({ name, location, text }: { name: string; location: string; text: string }) {
  return (
    <article className="group relative w-[320px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition hover:border-gold/60 hover:bg-white/[0.07] md:w-[400px]">
      <Quote
        className="absolute -right-3 -top-3 h-20 w-20 text-gold/15"
        aria-hidden
      />
      <div className="relative flex gap-0.5 text-gold">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <p className="relative mt-4 text-base leading-relaxed text-white/85">
        "{text}"
      </p>
      <div className="relative mt-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent" />
        <div className="text-right">
          <p className="font-serif text-base text-white">{name}</p>
          <p className="text-xs uppercase tracking-widest text-gold/80">{location}</p>
        </div>
      </div>
    </article>
  );
}

export function ReviewsScroll() {
  const loop = [...reviews, ...reviews];
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24">
      <div className="section-divider-gold absolute inset-x-0 top-0" />
      <div
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gold)" }}
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full opacity-15 blur-3xl"
        style={{ background: "var(--gold)" }}
      />
      <div className="relative mx-auto mb-12 max-w-7xl px-6 text-center md:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
          Testimonials
        </p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-5xl">
          What Our Clients Are Saying
        </h2>
        <div className="gold-divider mx-auto mt-6" />
      </div>
      <div className="group relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy to-transparent" />
        <div className="marquee flex w-max gap-6 px-6 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => (
            <Card key={i} {...r} />
          ))}
        </div>
      </div>
      <div className="section-divider-gold absolute inset-x-0 bottom-0" />
    </section>
  );
}
