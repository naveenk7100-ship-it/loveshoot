import React from 'react';
import { PACKAGES } from '../data';
import { Check, Clock, Zap, ArrowRight } from 'lucide-react';

export default function Packages({ onSelectPackage }) {
  return (
    <section id="packages" className="py-20 sm:py-32 border-b border-border bg-canvas">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 pb-6 border-b border-border gap-4">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-amber">Transparent Pricing</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-ink mt-2">Shoot Packages</h2>
          </div>
          <p className="text-sm sm:text-lg text-ink-muted max-w-xl leading-relaxed">
            All rates include shoot time, color grading, and audio mixing. Customizable for multi-day events or brand retainers.
          </p>
        </div>

        {/* 3 Large Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white border rounded-lg p-8 sm:p-10 flex flex-col justify-between transition-all relative ${
                pkg.isPopular
                  ? 'border-ink shadow-card ring-2 ring-ink'
                  : 'border-border shadow-subtle hover:border-ink/30'
              }`}
            >
              {/* Popular Badge */}
              {pkg.isPopular && (
                <div className="absolute -top-3.5 right-8 bg-amber text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-md shadow-xs">
                  {pkg.badge || 'Most Booked'}
                </div>
              )}

              <div>
                {/* Header */}
                <h3 className="text-2xl font-black text-ink tracking-tight">{pkg.name}</h3>
                <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">{pkg.tagline}</p>

                {/* Price Display */}
                <div className="mt-8 mb-8 pb-8 border-b border-border">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-ink">
                      {pkg.price}
                    </span>
                    <span className="text-sm sm:text-base text-ink-subtle font-medium">/{pkg.priceSubtext}</span>
                  </div>
                  <div className="mt-5 flex items-center gap-6 text-sm text-ink-muted font-medium">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber" />
                      <span>{pkg.turnaround}</span>
                    </div>
                  </div>
                </div>

                {/* Deliverables List */}
                <div className="space-y-3.5 mb-10">
                  <span className="text-xs font-bold text-ink uppercase tracking-wider block">
                    Deliverables:
                  </span>
                  {pkg.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                      <Check className="w-4 h-4 text-ink shrink-0 mt-1" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectPackage(pkg.name, pkg.price)}
                className={`w-full py-4 px-6 rounded-md text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 transition-all shadow-subtle ${
                  pkg.isPopular
                    ? 'bg-ink hover:bg-black text-white hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-white hover:bg-neutral-50 text-ink border border-border hover:border-ink/20'
                }`}
              >
                <span>Select {pkg.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
