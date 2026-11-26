import React, { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-32 border-b border-border bg-canvas">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 pb-6 border-b border-border gap-4">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-amber">Common Questions</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-ink mt-2">Frequently Asked</h2>
          </div>
          <p className="text-sm sm:text-lg text-ink-muted max-w-xl leading-relaxed">
            Everything you need to know about the mobile workflow, turnarounds, and bookings.
          </p>
        </div>

        {/* FAQ Accordion - Expansive & highly readable */}
        <div className="max-w-4xl mx-auto space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-border rounded-lg transition-all overflow-hidden shadow-subtle hover:border-ink/20"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-6 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-ink leading-snug">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-ink-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-amber' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-6 sm:pb-7 text-sm sm:text-base text-ink-muted leading-relaxed border-t border-neutral-100 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
