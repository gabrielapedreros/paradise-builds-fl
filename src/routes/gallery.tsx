import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Paradise Homes Remodeling" },
      { name: "description", content: "A look at recent luxury builds and remodels in Naples and Southwest Florida." },
      { property: "og:title", content: "Gallery — Paradise Homes Remodeling" },
      { property: "og:description", content: "Recent work from Paradise Homes Remodeling." },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <Layout>
      <section className="bg-canvas-3 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="eyebrow-dark">Gallery</p>
            <h1 className="mt-4 max-w-3xl font-serif text-3xl text-charcoal sm:text-4xl md:text-5xl">
              Our Work
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              We're curating photography from our latest Southwest Florida projects.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Compact coming-soon panel */}
      <section className="bg-canvas-4 py-10 md:py-14">
        <div className="mx-auto max-w-3xl px-6 md:px-8">
          <Reveal className="flex flex-col items-center border border-charcoal/10 bg-white px-6 py-10 text-center md:px-10 md:py-12">
            <Camera className="h-8 w-8 text-[var(--logo-blue)]" strokeWidth={1.25} />
            <p className="mt-4 eyebrow-dark">Coming Soon</p>
            <h2 className="mt-3 font-serif text-2xl text-charcoal md:text-3xl">
              Curating our latest project photography.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-charcoal/65">
              In the meantime, reach out and we'll share recent work directly.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-[var(--logo-blue)] hover:border-[var(--logo-blue)]"
            >
              Get in touch <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
