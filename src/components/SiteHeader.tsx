import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import logo from "@/assets/paradise-logo.jpg.asset.json";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled
          ? "bg-white border-b border-border shadow-sm"
          : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
        <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
          <img
            src={logo.url}
            alt="Paradise Homes Remodeling"
            className="h-24 w-auto md:h-32 lg:h-36"
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-base font-normal text-foreground/85 transition-colors hover:text-[var(--logo-blue)]"
              activeProps={{ className: "text-[var(--logo-blue)]" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+12393982136"
            className="btn-pop inline-flex items-center gap-2 rounded-full bg-[var(--logo-blue)] px-5 py-2.5 text-sm font-semibold text-white shadow-md md:px-6 md:py-3"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Call (239) 398-2136</span>
            <span className="sm:hidden">Call</span>
          </a>
          <button
            className="rounded-full p-2 text-navy lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-white lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-base font-normal text-foreground/85 hover:text-[var(--logo-blue)]"
                activeProps={{ className: "text-[var(--logo-blue)]" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
