import { useReveal } from "@/hooks/useReveal";

const reviews = [
  { name: "Michael R.", location: "Naples, FL", text: "Paradise remodeled our entire kitchen and primary bath. Impeccable craftsmanship and finished ahead of schedule." },
  { name: "Sofia G.", location: "Bonita Springs", text: "Professional, bilingual, and easy to work with. They treated our home like it was their own." },
  { name: "David & Karen L.", location: "Marco Island", text: "From blueprints to final walkthrough, every detail was handled. Truly a luxury experience." },
  { name: "Anthony P.", location: "Naples, FL", text: "Best contractor we've used in Naples. Honest pricing, no surprises, beautiful results." },
  { name: "Maria C.", location: "Estero, FL", text: "Our whole-home remodel exceeded expectations. The electrical and finish work are flawless." },
];

function Card({ name, location, text }: { name: string; location: string; text: string }) {
  return (
    <article className="relative w-[80vw] max-w-[320px] shrink-0 px-2 py-3 sm:w-[320px] md:w-[360px]">
      <span aria-hidden className="pointer-events-none absolute -top-1 left-0 font-serif text-[5rem] leading-none text-white/20 select-none">
        &ldquo;
      </span>
      <p className="relative mt-7 font-serif text-base leading-relaxed text-white/95">
        {text}
      </p>
      <div className="mt-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-white/70">
        <span className="h-px w-6 bg-white/40" />
        <span>{name} — {location}</span>
      </div>
    </article>
  );
}

export function ReviewsScroll() {
  const loop = [...reviews, ...reviews];
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <section ref={ref} className="bg-canvas-5 py-10 md:py-14">
      <div className={`mx-auto mb-6 max-w-7xl px-6 text-center md:px-8 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--gold)]">Testimonials</p>
        <h2 className="mt-3 font-serif text-2xl text-white md:text-3xl">
          What Our Clients Are Saying
        </h2>
      </div>
      <div className="group relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-canvas-5 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-canvas-5 to-transparent" />
        <div className="marquee flex w-max gap-10 px-8 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => <Card key={i} {...r} />)}
        </div>
      </div>
    </section>
  );
}
