import React, { useState } from 'react';
import { LOVESHOOT_CONFIG } from '../data';
import { Zap, Menu, X, ArrowUpRight, LayoutDashboard } from 'lucide-react';
import { InstagramIcon } from './Icons';

export default function Navbar({ currentRoute, navigateTo }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Packages', href: '#packages' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    if (currentRoute !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        const elem = document.querySelector(href);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const elem = document.querySelector(href);
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-border">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between">
        {/* Logo Badge (Black background, white text, lightning bolt) */}
        <button
          onClick={() => navigateTo('home')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="bg-ink text-white px-3.5 py-2 rounded-md flex items-center gap-2 transition-transform group-hover:scale-[1.02] shadow-xs">
            <Zap className="w-4 h-4 text-amber fill-amber" />
            <span className="font-bold text-base sm:text-lg tracking-tight">Loveshoot</span>
          </div>
          <span className="hidden sm:inline-block text-xs sm:text-sm text-ink-muted border-l border-border pl-3 font-medium tracking-wide">
            Shoot • Edit • Deliver
          </span>
        </button>

        {/* Desktop Navigation - Larger typography */}
        <nav className="hidden lg:flex items-center gap-8 text-ink-muted">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="hover:text-ink transition-colors font-semibold text-sm tracking-wider uppercase py-1"
            >
              {link.label}
            </button>
          ))}
          <a
            href={LOVESHOOT_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-ink transition-colors font-semibold text-sm tracking-wider uppercase py-1"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Instagram</span>
          </a>
        </nav>

        {/* Actions - Larger buttons */}
        <div className="hidden sm:flex items-center gap-3.5">
          {currentRoute === 'dashboard' ? (
            <button
              onClick={() => navigateTo('home')}
              className="text-xs sm:text-sm font-semibold text-ink-muted hover:text-ink border border-border px-4 py-2.5 rounded-md transition-colors"
            >
              ← Back to Site
            </button>
          ) : (
            <button
              onClick={() => navigateTo('dashboard')}
              className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink-muted hover:text-ink border border-border px-4 py-2.5 rounded-md transition-colors shadow-subtle hover:border-ink/20"
              title="Open owner demo dashboard"
            >
              <LayoutDashboard className="w-4 h-4 text-amber" />
              <span>Owner View (Demo)</span>
            </button>
          )}

          <button
            onClick={() => handleNavClick('#contact')}
            className="bg-ink hover:bg-black text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-md transition-all shadow-subtle hover:scale-[1.02] active:scale-[0.98]"
          >
            Book Now
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            onClick={() => navigateTo(currentRoute === 'dashboard' ? 'home' : 'dashboard')}
            className="p-2 text-ink-muted border border-border rounded-md"
            title="Toggle Dashboard"
          >
            <LayoutDashboard className="w-4 h-4 text-amber" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-ink border border-border rounded-md"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border bg-canvas px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-left text-base font-semibold text-ink py-2 border-b border-border/50"
              >
                {link.label}
              </button>
            ))}
            <a
              href={LOVESHOOT_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between text-base font-semibold text-ink py-2 border-b border-border/50"
            >
              <span>View on Instagram</span>
              <ArrowUpRight className="w-5 h-5 text-ink-muted" />
            </a>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateTo(currentRoute === 'dashboard' ? 'home' : 'dashboard');
              }}
              className="w-full flex items-center justify-center gap-2 border border-border py-3 text-sm font-semibold rounded-md text-ink bg-white shadow-subtle"
            >
              <LayoutDashboard className="w-4 h-4 text-amber" />
              <span>{currentRoute === 'dashboard' ? 'View Public Site' : 'Open Owner View (Demo)'}</span>
            </button>
            <button
              onClick={() => handleNavClick('#contact')}
              className="w-full bg-ink text-white py-3.5 text-sm font-bold rounded-md text-center shadow-subtle"
            >
              Book a Shoot
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
