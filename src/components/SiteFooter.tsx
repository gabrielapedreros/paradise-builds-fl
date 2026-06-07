import { Link } from "@tanstack/react-router";
import { Phone, Mail } from "lucide-react";
import logo from "@/assets/paradise-logo.jpg.asset.json";

export function SiteFooter() {
  return (
    <footer className="text-primary-foreground" style={{ backgroundColor: "oklch(0.18 0.07 258)" }}>
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="" className="h-14 w-auto rounded bg-white p-1" />
            <div>
              <p className="font-serif text-lg">Paradise Homes Remodeling</p>
              <p className="text-xs tracking-widest text-white/60 uppercase">
                Naples, FL · SWFL
              </p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-sm uppercase tracking-widest text-[var(--logo-blue)]">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link to="/" className="hover:text-[var(--logo-blue)]">Home</Link></li>
            <li><Link to="/about" className="hover:text-[var(--logo-blue)]">About</Link></li>
            <li><Link to="/services" className="hover:text-[var(--logo-blue)]">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-[var(--logo-blue)]">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--logo-blue)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm uppercase tracking-widest text-[var(--logo-blue)]">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>
              <a href="tel:+12393982136" className="flex items-center gap-2 hover:text-[var(--logo-blue)]">
                <Phone className="h-4 w-4 shrink-0" /> (239) 398-2136
              </a>
            </li>
            <li>
              <a href="mailto:contact@paradisebuildsfl.com" className="flex items-center gap-2 hover:text-[var(--logo-blue)]">
                <Mail className="h-4 w-4 shrink-0" /> contact@paradisebuildsfl.com
              </a>
            </li>
            <li className="pt-2 text-xs text-white/60">
              Mon–Sat · 8am–5pm
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 text-center text-xs text-white/60 md:px-8">
          © 2026 Paradise Homes Remodeling. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
