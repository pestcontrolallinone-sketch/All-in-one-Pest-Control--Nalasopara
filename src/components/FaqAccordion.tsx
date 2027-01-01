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
  if (faqs.length === 0) return null;

  return (
    <section data-aio-faq="true" className="space-y-4">
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">{heading}</h2>
      <div className="premium-surface divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {faqs.map((faq, idx) => (
          <details key={faq.question} open={idx === 0} className="group">
            <summary className="flex min-h-12 w-full cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 group-open:rotate-180 group-open:text-gold-600"
              />
            </summary>
            <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">{faq.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
