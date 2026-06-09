import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import logo from "@/assets/paradise-logo.png.asset.json";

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
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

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
          ? "bg-white border-b border-gray-100"
          : "bg-white/95 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={logo.url}
            alt="Paradise Homes Remodeling"
            className="h-11 w-auto md:h-14"
          />
          <span className="hidden font-display text-xl font-medium leading-[1] tracking-tight text-charcoal sm:inline md:text-2xl">
            Paradise Homes Remodeling
          </span>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-base font-medium tracking-wide text-charcoal/80 transition-colors hover:text-[var(--logo-blue)]"
              activeProps={{ className: "text-[var(--logo-blue)]" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {!isHome && (
            <>
              <a
                href="tel:+12393982136"
                className="btn-pop hidden items-center gap-2 rounded-none border border-charcoal px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-charcoal hover:bg-charcoal hover:text-white sm:inline-flex"
              >
                <Phone className="h-3.5 w-3.5" />
                (239) 398-2136
              </a>
              <a
                href="tel:+12393982136"
                className="btn-pop inline-flex items-center gap-2 rounded-none border border-charcoal px-4 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-charcoal hover:bg-charcoal hover:text-white sm:hidden"
              >
                <Phone className="h-3.5 w-3.5" /> Call
              </a>
            </>
          )}
          <button
            className="rounded-full p-2 text-charcoal lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gray-100 bg-white lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-gray-100 py-3 text-base font-medium tracking-wide text-charcoal/85 hover:text-[var(--logo-blue)]"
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
