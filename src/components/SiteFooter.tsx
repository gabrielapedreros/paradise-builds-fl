import { Link } from "@tanstack/react-router";
import { Phone, Mail } from "lucide-react";
import logo from "@/assets/paradise-logo.png.asset.json";

export function SiteFooter() {
  return (
    <footer className="bg-[#0b0b0d] text-white/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pt-12 pb-8 sm:grid-cols-2 md:px-8 md:pt-14 md:pb-10 lg:grid-cols-4">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="Paradise Homes Remodeling" className="h-12 w-auto" />
            <span className="font-serif text-base font-bold leading-tight text-white">
              Paradise Homes<br />Remodeling
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
            Serving Naples and Southwest Florida since 2010.
          </p>
        </div>

        <div className="min-w-0">
          <h4 className="text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--gold-dark)]">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/85">
            <li><Link to="/" className="hover:text-[var(--logo-blue)]">Home</Link></li>
            <li><Link to="/about" className="hover:text-[var(--logo-blue)]">About</Link></li>
            <li><Link to="/services" className="hover:text-[var(--logo-blue)]">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-[var(--logo-blue)]">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--logo-blue)]">Contact</Link></li>
          </ul>
        </div>

        <div className="min-w-0">
          <h4 className="text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--gold-dark)]">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/85">
            <li>
              <a href="tel:+12393982136" className="inline-flex items-center gap-2 hover:text-[var(--logo-blue)]">
                <Phone className="h-3.5 w-3.5 shrink-0" /> (239) 398-2136
              </a>
            </li>
            <li>
              <a href="mailto:contact@paradisebuildsfl.com" className="inline-flex max-w-full items-center gap-2 break-all hover:text-[var(--logo-blue)]">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="break-all">contact@paradisebuildsfl.com</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <h4 className="text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--gold-dark)]">Hours</h4>
          <ul className="mt-5 space-y-2 text-sm text-white/85">
            <li>Monday – Saturday</li>
            <li>8:00 AM – 5:00 PM</li>
            <li className="pt-2 text-xs text-white/50">Naples, FL · Southwest Florida</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 text-xs text-white/45 md:px-8">
          © 2026 Paradise Homes Remodeling. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
