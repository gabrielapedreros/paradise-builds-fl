import { createFileRoute } from "@tanstack/react-router";
import { Camera } from "lucide-react";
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

const labels = [
  "Kitchen Remodel · Naples",
  "Primary Bath · Bonita Springs",
  "Whole-Home Build · Marco Island",
  "Epoxy Garage · Estero",
  "Custom Cabinetry · Naples",
  "Outdoor Living · Fort Myers",
  "Crown Molding · Naples",
  "EV Charger Install · Naples",
  "Drywall Refinish · Naples",
];

function GalleryPage() {
  return (
    <Layout>
      <section className="bg-navy py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Our Work</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl">Gallery</h1>
          <p className="mt-5 max-w-xl text-white/70">
            We're updating our portfolio with real project photos. Check back
            soon — or call us for recent references.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {labels.map((label) => (
            <figure
              key={label}
              className="group relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-lg border border-border bg-gradient-to-br from-secondary via-background to-accent/50 p-6 text-center shadow-sm transition hover:border-gold"
            >
              <Camera className="h-8 w-8 text-gold/70" />
              <figcaption className="mt-3 font-serif text-sm text-navy">{label}</figcaption>
              <span className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                Photo coming soon
              </span>
            </figure>
          ))}
        </div>
      </section>

      <CallCta />
    </Layout>
  );
}
