import React from 'react';
import { SERVICES } from '../data';
import { Check, ArrowRight, Car, Flame, Store } from 'lucide-react';

export default function Services({ onSelectService }) {
  const getIcon = (id) => {
    switch (id) {
      case 'cars':
        return <Car className="w-6 h-6 text-amber" />;
      case 'events':
        return <Flame className="w-6 h-6 text-amber" />;
      case 'business':
        return <Store className="w-6 h-6 text-amber" />;
      default:
        return <Flame className="w-6 h-6 text-amber" />;
    }
  };

  return (
    <section id="services" className="py-20 sm:py-32 border-b border-border bg-canvas">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 pb-6 border-b border-border gap-4">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-amber">Specialized Verticals</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-ink mt-2">What I Shoot</h2>
          </div>
          <p className="text-sm sm:text-lg text-ink-muted max-w-xl leading-relaxed">
            Engineered specifically for short-form mobile attention spans. No 3-week delays, no bulky gear, and no bloated crew fees.
          </p>
        </div>

        {/* 3 Large Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-border rounded-lg p-8 sm:p-10 flex flex-col justify-between hover:border-ink/30 transition-all shadow-subtle hover:shadow-card"
            >
              <div>
                <div className="w-14 h-14 rounded-lg bg-canvas border border-border flex items-center justify-center mb-6">
                  {getIcon(service.id)}
                </div>

                <h3 className="text-2xl font-black text-ink tracking-tight">{service.title}</h3>
                <p className="text-sm sm:text-base font-semibold text-amber-hover mt-1.5">{service.tagline}</p>
                <p className="text-sm sm:text-base text-ink-muted mt-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverables checklist */}
                <div className="mt-8 pt-6 border-t border-border">
                  <span className="text-xs font-bold text-ink uppercase tracking-wider block mb-4">
                    What's Included:
                  </span>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-ink-muted">
                        <Check className="w-4 h-4 text-ink shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-border flex items-center justify-between">
                <span className="text-xs sm:text-sm text-ink-subtle font-medium">
                  {service.idealFor}
                </span>
                <button
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-amber transition-colors group"
                >
                  <span>Select Vertical</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
