import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { CallCta } from "@/components/CallCta";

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
      <section className="bg-navy py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Our Work</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">Gallery</h1>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            We're updating our portfolio with real project photos, check back soon.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 md:px-8 md:py-32">
        <div className="rounded-3xl border border-border bg-secondary/40 px-6 py-16 text-center md:px-12 md:py-20">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
            <Camera className="h-6 w-6 text-gold" />
          </div>
          <h2 className="mt-6 font-serif text-3xl text-navy md:text-4xl">
            Gallery coming soon
          </h2>
          <div className="gold-divider mx-auto mt-5" />
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            We're curating photography from our latest Naples projects. In the
            meantime, reach out and we'll share work that matches your vision.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold"
          >
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CallCta />
    </Layout>
  );
}
