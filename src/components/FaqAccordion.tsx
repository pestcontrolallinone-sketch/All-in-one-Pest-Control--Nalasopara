import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../types/seo';

interface FaqAccordionProps {
  faqs: FaqItem[];
  heading?: string;
}

export default function FaqAccordion({
  faqs,
  heading = 'Frequently Asked Questions',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section data-aio-faq="true" className="space-y-4">
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">{heading}</h2>
      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex min-h-12 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">{faq.answer}</div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
