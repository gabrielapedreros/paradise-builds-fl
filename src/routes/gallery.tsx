import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import luxKitchen from "@/assets/lux-kitchen.jpg";
import luxBath from "@/assets/lux-bath.jpg";
import luxLiving from "@/assets/lux-living.jpg";
import luxExterior from "@/assets/lux-exterior.jpg";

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
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="eyebrow-dark">Gallery</p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl text-charcoal md:text-6xl lg:text-7xl">
            Our Work
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal/70">
            We're curating photography from our latest Southwest Florida projects.
          </p>
        </div>
      </section>

      {/* Teaser — stacked blurred imagery */}
      <section className="bg-alabaster">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-10 md:px-8 md:pb-32 md:pt-14">
          <div className="relative mx-auto h-[420px] max-w-4xl md:h-[560px]">
            {/* Stack of blurred images */}
            <div className="absolute left-[6%] top-6 h-[78%] w-[62%] rotate-[-4deg] overflow-hidden shadow-2xl">
              <img src={luxLiving} alt="" aria-hidden className="h-full w-full object-cover" style={{ filter: "blur(2px)" }} />
            </div>
            <div className="absolute right-[8%] top-0 h-[82%] w-[58%] rotate-[3deg] overflow-hidden shadow-2xl">
              <img src={luxKitchen} alt="" aria-hidden className="h-full w-full object-cover" style={{ filter: "blur(2px)" }} />
            </div>
            <div className="absolute left-[22%] bottom-0 h-[64%] w-[56%] rotate-[-1deg] overflow-hidden shadow-2xl">
              <img src={luxBath} alt="" aria-hidden className="h-full w-full object-cover" style={{ filter: "blur(3px)" }} />
            </div>
            <div className="absolute right-[18%] bottom-4 h-[58%] w-[44%] rotate-[2deg] overflow-hidden shadow-2xl">
              <img src={luxExterior} alt="" aria-hidden className="h-full w-full object-cover" style={{ filter: "blur(3px)" }} />
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 px-6 text-center backdrop-blur-sm">
              <p className="eyebrow-dark">Coming Soon</p>
              <h2 className="mt-5 max-w-xl font-serif text-3xl text-charcoal md:text-5xl">
                Curating our latest Southwest Florida project photography.
              </h2>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-[var(--logo-blue)] hover:border-[var(--logo-blue)]"
              >
                Get in touch <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
