import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export interface FAQItem {
  q: string;
  a: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      {/* Header strip */}
      <div className="flex items-center gap-3 border-b border-gray-200 bg-gradient-to-r from-brand-cream to-white px-6 py-5 sm:px-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy">
          <HelpCircle size={20} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-lg font-semibold text-brand-navy">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-gray-500">
            {items.length} questions · tap any row to expand
          </p>
        </div>
      </div>

      <ul className="divide-y divide-gray-100">
        {items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${i}`;
          const buttonId = `faq-button-${i}`;

          return (
            <li key={item.q} className="group">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`flex w-full items-start gap-4 px-6 py-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold/60 sm:px-8 ${
                    isOpen ? 'bg-brand-cream/60' : 'hover:bg-gray-50'
                  }`}
                >
                  {/* Number badge */}
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      isOpen
                        ? 'bg-brand-gold text-white'
                        : 'bg-gray-100 text-gray-500 group-hover:bg-brand-navy group-hover:text-white'
                    }`}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span className="flex-1 text-sm font-semibold leading-relaxed text-brand-navy sm:text-base">
                    {item.q}
                  </span>

                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={`mt-0.5 shrink-0 text-gray-400 transition-transform duration-300 group-hover:text-brand-navy ${
                      isOpen ? 'rotate-180 text-brand-gold' : ''
                    }`}
                  />
                </button>
              </h3>

              {/* Animated panel using grid-template-rows trick */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="relative ml-6 border-l-2 border-brand-gold/40 px-6 pb-6 pt-1 text-sm leading-relaxed text-gray-600 sm:ml-8 sm:px-8">
                    {item.a}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Footer hint */}
      <div className="border-t border-gray-100 bg-gray-50/60 px-6 py-4 text-center text-xs text-gray-500 sm:px-8">
        Still have a question?{' '}
        <a
          href="/contact"
          className="font-medium text-brand-navy underline decoration-brand-gold/60 underline-offset-2 hover:text-brand-gold"
        >
          Contact our admissions team
        </a>
      </div>
    </div>
  );
}