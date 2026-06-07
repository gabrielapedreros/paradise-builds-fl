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
    <article className="relative w-[82vw] max-w-[340px] shrink-0 px-2 py-4 sm:w-[340px] md:w-[380px] md:max-w-[380px] slide-in-right-soft">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-1 left-0 font-serif text-[6rem] leading-none text-charcoal/10 select-none"
      >
        &ldquo;
      </span>
      <p className="relative mt-8 font-serif text-base leading-relaxed text-charcoal/90 md:text-lg">
        {text}
      </p>
      <div className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-charcoal/55">
        <span className="h-px w-6 bg-charcoal/30" />
        <span>{name} — {location}</span>
      </div>
    </article>
  );
}

export function ReviewsScroll() {
  const loop = [...reviews, ...reviews];
  return (
    <section className="bg-sand py-12 md:py-16">
      <div className="mx-auto mb-8 max-w-7xl px-6 text-center md:px-8">
        <p className="eyebrow-dark">Testimonials</p>
        <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl lg:text-5xl">
          What Our Clients Are Saying
        </h2>
      </div>
      <div className="group relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-sand to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-sand to-transparent" />
        <div className="marquee flex w-max gap-12 px-8 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => (
            <Card key={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
