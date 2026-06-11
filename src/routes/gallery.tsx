import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import img6188 from "@/assets/IMG_6188.jpeg";
import img7009 from "@/assets/IMG_7009.jpeg";
import img7013 from "@/assets/IMG_7013.jpeg";
import img7015 from "@/assets/IMG_7015.jpeg";
import img7016 from "@/assets/IMG_7016.jpeg";
import img7018 from "@/assets/IMG_7018.jpeg";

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

const galleryItems = [
  {
    src: img6188,
    alt: "Block wall construction with scaffolding on a commercial build",
    layout:
      "min-h-[280px] sm:min-h-[320px] md:col-start-1 md:row-start-1 md:row-span-2 md:min-h-0",
  },
  {
    src: img7013,
    alt: "Modern commercial building exterior under construction",
    layout:
      "min-h-[220px] sm:min-h-[260px] md:col-start-2 md:row-start-1 md:min-h-0",
  },
  {
    src: img7015,
    alt: "Large-scale commercial building with loading bays",
    layout:
      "min-h-[220px] sm:min-h-[260px] md:col-start-3 md:row-start-1 md:min-h-0",
  },
  {
    src: img7018,
    alt: "Ground-up commercial construction with CMU block structure",
    layout:
      "min-h-[220px] sm:min-h-[260px] md:col-start-2 md:row-start-2 md:min-h-0",
  },
  {
    src: img7009,
    alt: "Contemporary building facade during exterior completion",
    layout:
      "min-h-[280px] sm:min-h-[320px] md:col-start-3 md:row-start-2 md:min-h-0",
  },
  {
    src: img7016,
    alt: "Wide view of parallel commercial buildings under construction",
    layout:
      "min-h-[240px] sm:min-h-[280px] md:col-span-3 md:col-start-1 md:row-start-3 md:min-h-0",
  },
];

function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  function showPrev() {
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length,
    );
  }

  function showNext() {
    setActiveIndex((i) =>
      i === null ? null : (i + 1) % galleryItems.length,
    );
  }

  return (
    <Layout>
      <section className="bg-canvas-3 py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <p className="eyebrow-dark">Gallery</p>
            <h1 className="mt-4 max-w-3xl text-charcoal">
              Our Work
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              Recent ground-up and commercial projects across Southwest Florida.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvas-4 py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:auto-rows-[minmax(260px,1fr)] md:gap-4">
            {galleryItems.map(({ src, alt, layout }, i) => (
              <Reveal
                key={alt}
                from="blur"
                delay={i * 80}
                className={`image-zoom group relative overflow-hidden border border-charcoal/10 bg-white ${layout}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className="absolute inset-0 cursor-zoom-in"
                  aria-label={`View larger: ${alt}`}
                >
                  <img
                    src={src}
                    alt={alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-10 flex flex-col items-start gap-4 border-t border-charcoal/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-charcoal/70">
                Want to see more or discuss a project like these? We'd love to hear from you.
              </p>
              <Link
                to="/contact"
                className="btn-pop inline-flex shrink-0 items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:border-[var(--logo-blue)] hover:text-[var(--logo-blue)]"
              >
                Get in touch <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent className="max-h-[95vh] max-w-[min(96vw,1200px)] gap-0 border-0 bg-transparent p-2 shadow-none sm:p-4 [&>button]:right-2 [&>button]:top-2 [&>button]:text-white [&>button]:opacity-90 [&>button]:hover:opacity-100 [&>button]:hover:bg-white/10">
          {activeItem && (
            <>
              <DialogTitle className="sr-only">{activeItem.alt}</DialogTitle>
              <div className="relative flex items-center justify-center">
                <button
                  type="button"
                  onClick={showPrev}
                  className="absolute left-0 z-10 hidden rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 sm:inline-flex"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[85vh] w-full rounded-sm object-contain"
                />
                <button
                  type="button"
                  onClick={showNext}
                  className="absolute right-0 z-10 hidden rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 sm:inline-flex"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-white/80 sm:text-sm">
                {activeItem.alt}
              </p>
              <div className="mt-3 flex justify-center gap-3 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  className="rounded-full bg-white/15 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="rounded-full bg-white/15 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
