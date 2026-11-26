import React from 'react';
import { LOVESHOOT_CONFIG } from '../data';
import { ArrowRight, Zap } from 'lucide-react';
import { InstagramIcon } from './Icons';

export default function Hero({ onBookClick }) {
  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-32 border-b border-border bg-canvas">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Device & Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white border border-border rounded-full text-xs sm:text-sm text-ink-muted mb-8 shadow-subtle">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-semibold text-ink">{LOVESHOOT_CONFIG.deviceBadge}</span>
          <span className="text-border-dark">•</span>
          <span className="font-medium">4K ProRes 60fps Mobile Mastery</span>
        </div>

        {/* Large, Bold, Prominent Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-ink max-w-6xl leading-[1.06]">
          Cinematic reels for car delivery, events &amp; brands.
        </h1>

        {/* Prominent Subtext */}
        <p className="mt-8 text-lg sm:text-2xl md:text-2xl text-ink-muted max-w-4xl leading-relaxed font-normal">
          <strong className="text-ink font-bold">{LOVESHOOT_CONFIG.tagline}</strong> — mobile, agile, high-retention reel creation. Handover unveilings, marathon energy, and brand launches delivered within 24 to 48 hours.
        </p>

        {/* Large Action CTAs */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center gap-4 sm:gap-6">
          <button
            onClick={onBookClick}
            className="inline-flex items-center gap-3 bg-ink hover:bg-black text-white px-7 sm:px-9 py-4 sm:py-4.5 rounded-md text-base sm:text-lg font-bold transition-all shadow-card hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Book a shoot</span>
            <ArrowRight className="w-5 h-5 text-amber" />
          </button>

          <a
            href={LOVESHOOT_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white hover:bg-neutral-50 text-ink border border-border px-7 sm:px-8 py-4 sm:py-4.5 rounded-md text-base sm:text-lg font-semibold transition-all shadow-subtle hover:border-ink/20"
          >
            <InstagramIcon className="w-5 h-5 text-ink-muted" />
            <span>View on Instagram</span>
            <span className="text-xs sm:text-sm text-ink-subtle font-mono">(@loveee.shoot)</span>
          </a>
        </div>

        {/* High-Impact Highlights Banner */}
        <div className="mt-16 sm:mt-24 pt-10 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {LOVESHOOT_CONFIG.highlights.map((item, idx) => (
            <div key={idx} className="bg-white border border-border rounded-lg p-6 sm:p-8 flex items-start gap-4 shadow-subtle hover:border-ink/20 transition-all">
              <div className="w-10 h-10 rounded-md bg-amber-light border border-amber-border flex items-center justify-center shrink-0 mt-0.5">
                <Zap className="w-5 h-5 text-amber fill-amber" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-ink">{item.title}</h4>
                <p className="text-sm sm:text-base text-ink-muted mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
