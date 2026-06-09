import { Star } from "lucide-react";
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
    <article className="relative w-[78vw] max-w-[300px] shrink-0 rounded-lg border border-white/10 bg-white/[0.05] px-5 py-5 sm:w-[300px] md:w-[320px]">
      <div className="flex items-center gap-1 text-[var(--gold)]">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-white/90">
        “{text}”
      </p>
      <div className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.22em]">
        <span className="h-px w-5 bg-[var(--gold)]" />
        <span className="font-semibold text-white">{name}</span>
        <span className="text-white/55">— {location}</span>
      </div>
    </article>
  );
}

export function ReviewsScroll() {
  const loop = [...reviews, ...reviews];
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <section ref={ref} className="bg-canvas-6 py-10 md:py-14">
      <div className={`mx-auto mb-5 max-w-7xl px-6 md:px-8 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">★ Testimonials</p>
        <h2 className="mt-2 text-white">
          What our clients are saying
        </h2>
      </div>
      <div className="group relative overflow-hidden" data-no-reveal>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 sm:w-32 bg-gradient-to-r from-canvas-6 via-canvas-6/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 sm:w-32 bg-gradient-to-l from-canvas-6 via-canvas-6/80 to-transparent" />
        <div className="marquee flex w-max gap-4 px-6 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => <Card key={i} {...r} />)}
        </div>
      </div>
    </section>
  );
}
