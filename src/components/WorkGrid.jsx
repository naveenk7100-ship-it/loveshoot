import React, { useState } from 'react';
import { REEL_CATEGORIES, LOVESHOOT_CONFIG } from '../data';
import { Play, ExternalLink, X, Eye, Music, Calendar } from 'lucide-react';
import { InstagramIcon } from './Icons';

export default function WorkGrid() {
  const [activeTab, setActiveTab] = useState('cars');
  const [activeModalReel, setActiveModalReel] = useState(null);

  const currentCategory = REEL_CATEGORIES.find((cat) => cat.id === activeTab) || REEL_CATEGORIES[0];

  return (
    <section id="work" className="py-20 sm:py-32 border-b border-border bg-canvas">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 pb-6 border-b border-border gap-4">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-amber">Selected Portfolio</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-ink mt-2">Reels by Category</h2>
          </div>
          <p className="text-sm sm:text-lg text-ink-muted max-w-xl leading-relaxed">
            All captured on iPhone 15 Pro with ProRes color grading. Click any reel card to preview or open directly on Instagram.
          </p>
        </div>

        {/* Large Category Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-3 mb-10 border-b border-border/80 no-scrollbar">
          {REEL_CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-6 py-3 rounded-md text-sm sm:text-base font-bold transition-all whitespace-nowrap flex items-center gap-3 ${
                  isActive
                    ? 'bg-ink text-white shadow-card scale-[1.01]'
                    : 'bg-white text-ink-muted border border-border hover:text-ink hover:border-ink/20 shadow-subtle'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white font-mono' : 'bg-neutral-100 text-ink-muted font-mono'
                }`}>
                  {cat.reels.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Description Banner */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between text-sm sm:text-base text-ink-muted bg-white border border-border px-6 py-4 rounded-lg shadow-subtle gap-2">
          <span className="font-medium text-ink">{currentCategory.description}</span>
          <a
            href={LOVESHOOT_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-ink font-bold hover:text-amber transition-colors shrink-0"
          >
            <span>See more on @loveee.shoot</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Large Prominent Grid of Reels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {currentCategory.reels.map((reel) => (
            <div
              key={reel.id}
              className="bg-white border border-border rounded-lg overflow-hidden flex flex-col group hover:border-ink/40 transition-all shadow-subtle hover:shadow-card"
            >
              {/* 9:16 Vertical Video Card */}
              <div
                className="relative aspect-[9/13] sm:aspect-[9/14] overflow-hidden bg-neutral-900 cursor-pointer"
                onClick={() => setActiveModalReel(reel)}
              >
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-95"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30 pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold pointer-events-none">
                  <span className="bg-black/70 backdrop-blur-md px-3 py-1 rounded-md border border-white/10 flex items-center gap-1.5 shadow-xs">
                    <Eye className="w-3.5 h-3.5 text-amber" />
                    <span>{reel.views}</span>
                  </span>
                  <span className="bg-black/70 backdrop-blur-md px-3 py-1 rounded-md border border-white/10 shadow-xs font-mono">
                    {reel.duration}
                  </span>
                </div>

                {/* Center Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-white/95 text-ink flex items-center justify-center shadow-card group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 ml-1 fill-ink" />
                  </div>
                </div>

                {/* Bottom Metadata */}
                <div className="absolute bottom-4 left-4 right-4 text-white pointer-events-none">
                  <span className="text-xs text-amber font-bold uppercase tracking-wider block mb-1">
                    {reel.client}
                  </span>
                  <h4 className="text-lg sm:text-xl font-black line-clamp-2 text-white tracking-tight leading-snug">
                    {reel.title}
                  </h4>
                </div>
              </div>

              {/* Bottom Card Details */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-6">
                <div>
                  <p className="text-sm sm:text-base text-ink-muted line-clamp-2 leading-relaxed">
                    {reel.caption}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-ink-subtle font-medium">
                    <Music className="w-4 h-4 text-amber shrink-0" />
                    <span className="truncate">{reel.sound}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-ink-subtle flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4" />
                    <span>{reel.date}</span>
                  </span>

                  <a
                    href={reel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-amber transition-colors"
                  >
                    <span>View on Instagram</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reel Preview Modal */}
      {activeModalReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm">
          <div className="bg-white rounded-lg max-w-lg w-full border border-border shadow-card overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-bold text-amber tracking-wider block">
                  Reel Details
                </span>
                <h3 className="text-base sm:text-lg font-black text-ink truncate max-w-sm">
                  {activeModalReel.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalReel(null)}
                className="p-1.5 text-ink-muted hover:text-ink rounded-md transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <div className="aspect-[9/12] w-full rounded-lg overflow-hidden relative mb-5 bg-neutral-950">
                <img
                  src={activeModalReel.thumbnail}
                  alt={activeModalReel.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/45 flex items-center justify-center p-4">
                  <a
                    href={activeModalReel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-ink px-6 py-3.5 rounded-md font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-card hover:bg-neutral-100 transition-transform hover:scale-105"
                  >
                    <InstagramIcon className="w-5 h-5 text-amber" />
                    <span>Open in Instagram App</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-bold text-ink">Client / Context: </span>
                  <span className="text-ink-muted">{activeModalReel.client}</span>
                </div>
                <div>
                  <span className="font-bold text-ink">Caption: </span>
                  <span className="text-ink-muted">{activeModalReel.caption}</span>
                </div>
                <div>
                  <span className="font-bold text-ink">Audio: </span>
                  <span className="text-ink-muted">{activeModalReel.sound}</span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-canvas border-t border-border flex justify-end gap-3">
              <button
                onClick={() => setActiveModalReel(null)}
                className="px-4 py-2.5 text-sm font-semibold text-ink-muted border border-border rounded-md hover:text-ink bg-white"
              >
                Close
              </button>
              <a
                href={activeModalReel.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-sm font-bold bg-ink text-white rounded-md hover:bg-black flex items-center gap-2"
              >
                <span>Launch Reel</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
