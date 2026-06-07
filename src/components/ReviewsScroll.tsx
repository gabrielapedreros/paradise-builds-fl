import { Star } from "lucide-react";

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
    <article className="w-[80vw] max-w-[320px] shrink-0 rounded-2xl border border-border bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:border-navy/40 hover:shadow-md sm:w-[320px] md:max-w-[380px] md:w-[380px]">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-gold text-gold" />
        ))}
      </div>
      <p className="mt-5 text-base leading-relaxed text-foreground/85">
        &ldquo;{text}&rdquo;
      </p>
      <div className="mt-6 border-t border-border pt-4">
        <p className="font-serif text-base text-navy">{name}</p>
        <p className="mt-0.5 text-xs uppercase tracking-widest text-muted-foreground">
          {location}
        </p>
      </div>
    </article>
  );
}

export function ReviewsScroll() {
  const loop = [...reviews, ...reviews];
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto mb-8 max-w-7xl px-6 text-center md:px-8">
        <p className="eyebrow-dark">Testimonials</p>
        <h2 className="mt-3 font-serif text-3xl text-navy md:text-4xl lg:text-5xl">
          What Our Clients Are Saying
        </h2>
        <div className="gold-divider mx-auto mt-5" />
      </div>
      <div className="group relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
        <div className="marquee flex w-max gap-6 px-6 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => (
            <Card key={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
