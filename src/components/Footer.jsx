import React from 'react';
import { LOVESHOOT_CONFIG } from '../data';
import { Zap, ArrowUpRight, LayoutDashboard } from 'lucide-react';
import { InstagramIcon } from './Icons';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-canvas border-t border-border py-16 sm:py-24 text-sm text-ink-muted">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-border">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-ink text-white px-3.5 py-2 rounded-md flex items-center gap-2 inline-block shadow-xs">
                <Zap className="w-4 h-4 text-amber fill-amber" />
                <span className="font-bold text-base sm:text-lg tracking-tight">Loveshoot</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
              {LOVESHOOT_CONFIG.bio}
            </p>
            <div className="text-xs sm:text-sm text-ink-subtle font-medium">
              Device: {LOVESHOOT_CONFIG.deviceBadge} • Available across South India
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-bold text-ink uppercase tracking-wider block mb-4">
              Navigation
            </span>
            <ul className="space-y-3 text-sm sm:text-base font-medium">
              <li>
                <a href="#work" className="hover:text-ink transition-colors">Selected Work</a>
              </li>
              <li>
                <a href="#services" className="hover:text-ink transition-colors">Verticals &amp; Deliverables</a>
              </li>
              <li>
                <a href="#packages" className="hover:text-ink transition-colors">Pricing Packages</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-ink transition-colors">Frequently Asked</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-ink transition-colors">Book Shoot</a>
              </li>
            </ul>
          </div>

          {/* Social & Admin */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-xs font-bold text-ink uppercase tracking-wider block mb-4">
              Connect &amp; Demo
            </span>
            <div className="space-y-3 font-medium text-sm sm:text-base">
              <a
                href={LOVESHOOT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-ink hover:text-amber transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-amber" />
                <span>Instagram: {LOVESHOOT_CONFIG.handle}</span>
                <ArrowUpRight className="w-4 h-4 text-ink-subtle" />
              </a>

              <button
                onClick={() => onNavigate('dashboard')}
                className="flex items-center gap-2 text-ink hover:text-amber transition-colors pt-1"
              >
                <LayoutDashboard className="w-4 h-4 text-amber" />
                <span>Open Owner View (Demo Dashboard)</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-ink-subtle pt-3 leading-relaxed">
              Configured via single source of truth <code className="text-ink font-mono bg-white px-1.5 py-0.5 rounded border border-border font-bold">src/data.js</code>.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-ink-subtle font-medium">
          <div>
            © {currentYear} Loveshoot. All rights reserved. Shot on iPhone.
          </div>
          <div className="flex items-center gap-4">
            <span>Clean Minimal Full-Screen Design</span>
            <span>•</span>
            <span>Zero Bloat &amp; LocalStorage Leads</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
