import { Link } from "@tanstack/react-router";
import { Phone, Mail } from "lucide-react";
import logo from "@/assets/paradise-logo.jpg.asset.json";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="" className="h-12 w-auto rounded bg-white p-1" />
            <div>
              <p className="font-serif text-lg">Paradise Homes Remodeling</p>
              <p className="text-xs tracking-widest text-white/60 uppercase">
                Naples, FL · SWFL
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
            Building and renovating luxury homes across Southwest Florida for over
            15 years. Licensed, insured, and bilingual — start to finish.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-sm uppercase tracking-widest text-gold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
            <li><Link to="/services" className="hover:text-gold">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm uppercase tracking-widest text-gold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>
              <a href="tel:+12393982136" className="flex items-center gap-2 hover:text-gold">
                <Phone className="h-4 w-4" /> 239-398-2136
              </a>
            </li>
            <li>
              <a href="mailto:contact@paradisebuildsfl.com" className="flex items-center gap-2 hover:text-gold">
                <Mail className="h-4 w-4" /> contact@paradisebuildsfl.com
              </a>
            </li>
            <li className="pt-2 text-xs text-white/60">
              CGC Licensed · EC Certified · Bluetron Certified
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 text-center text-xs text-white/60 md:px-8">
          © 2025 Paradise Homes Remodeling. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
