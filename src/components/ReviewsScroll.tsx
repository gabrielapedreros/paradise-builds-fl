import { Star } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const reviews = [
  { name: "Phil D.", text: "I reached Edgar on very short notice to fix a problem with a coach light on my garage. He came same day and fixed the problem very quickly, and was great about communicating with me." },
  { name: "Ryan B.", text: "We had a few electrical issues from a lightning strike. Edgar was able to come out quickly to diagnose and fix the issues. Great service and great communication." },
  { name: "Brad A.", text: "Incredible electrician! Shows up on time and pays attention to detail and safety! Would highly recommend" },
  { name: "Levin S.", text: "Really good work and once started really quick in getting everything done" },
  { name: "Cyndi I.", text: "Great service and really nice people. Highly recommend." },
  { name: "Delores C.", text: "Reliable same-day service." },
  { name: "K. Jacobs", text: "I have used this company and feel very fortunate to have found an honest, licensed, and insured electrician. Edgar was the best electrician ever. He fixed so many issues. His prices are also incredibly competitive. We will always use this company and recommend Edgar's expertise." },
  { name: "K. N.", text: "Best licensed and insured electrician we've ever had. Very pleased with all the work Edgar and Stephan have done." },
  { name: "James T.", text: "Responded quickly to my call, scheduled me immediately and swiftly and competently completed the job. Very pleased, I will use Edgar again for all electrical work." },
  { name: "Chris N.", text: "Superb service and workmanship. Very satisfied. I have used Edgar several times and I definitely will recommend him to my family and friends." },
  { name: "Beth G.", text: "On time, left no stone unturned, Edgar was a pleasure." },
];

function Card({ name, text }: { name: string; text: string }) {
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
        <p className="eyebrow-light">★ Testimonials</p>
        <h2 className="mt-2 text-white">
          What our clients are saying
        </h2>
      </div>
      <div className="group relative overflow-hidden" data-no-reveal>
        <div className="marquee flex w-max gap-4 px-6 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => <Card key={i} {...r} />)}
        </div>
      </div>
    </section>
  );
}
