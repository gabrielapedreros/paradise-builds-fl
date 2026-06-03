import { Star } from "lucide-react";

const reviews = [
  {
    name: "Michael R.",
    text: "Paradise remodeled our entire kitchen and primary bath. Impeccable craftsmanship and finished ahead of schedule.",
  },
  {
    name: "Sofia G.",
    text: "Professional, bilingual, and easy to work with. They treated our home like it was their own.",
  },
  {
    name: "David & Karen L.",
    text: "From blueprints to final walkthrough, every detail was handled. Truly a luxury experience.",
  },
  {
    name: "Anthony P.",
    text: "Best contractor we've used in Naples. Honest pricing, no surprises, beautiful results.",
  },
  {
    name: "Maria C.",
    text: "Our whole-home remodel exceeded expectations. The electrical and finish work are flawless.",
  },
];

function Card({ name, text }: { name: string; text: string }) {
  return (
    <article className="w-[320px] shrink-0 rounded-lg border border-border bg-card p-6 shadow-sm md:w-[380px]">
      <div className="flex gap-0.5 text-gold">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-foreground/80">"{text}"</p>
      <p className="mt-4 font-serif text-sm text-navy">— {name}</p>
    </article>
  );
}

export function ReviewsScroll() {
  const loop = [...reviews, ...reviews];
  return (
    <section className="border-y border-border bg-secondary/40 py-16">
      <div className="mx-auto mb-10 max-w-7xl px-6 md:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Testimonials</p>
        <h2 className="mt-2 font-serif text-3xl text-navy md:text-4xl">
          What Our Clients Are Saying
        </h2>
      </div>
      <div className="group relative overflow-hidden">
        <div className="marquee flex w-max gap-6 px-6 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => (
            <Card key={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
