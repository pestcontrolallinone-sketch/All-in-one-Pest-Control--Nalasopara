import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, MapPin } from 'lucide-react';
import { NALASOPARA_TOP_20_REVIEWS } from '../data/nalasoparaReviews';
import { BRANCHES } from '../data/business';

interface NalasoparaReviewsCarouselProps {
  variant?: 'preview' | 'full';
}

export default function NalasoparaReviewsCarousel({
  variant = 'full',
}: NalasoparaReviewsCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [showAll, setShowAll] = useState(variant === 'full');

  const visibleReviews =
    variant === 'preview' && !showAll
      ? NALASOPARA_TOP_20_REVIEWS.slice(0, 3)
      : NALASOPARA_TOP_20_REVIEWS;

  const scrollByCards = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5">
            <span className="text-sm leading-none tracking-tight text-amber-500" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <span className="text-xs font-bold text-slate-900 tabular-nums">4.9 / 5</span>
            <span className="text-xs text-slate-600">(179 Google Reviews)</span>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-800">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            Highlighted Top {visibleReviews.length} 5★ Reviews · Nalasopara Branch
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {variant === 'preview' && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-9 items-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-700 hover:text-teal-800 whitespace-nowrap cursor-pointer"
            >
              {showAll ? 'Show 3 Highlights' : 'View All 20 Reviews'}
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollByCards('left')}
            aria-label="Scroll previous Nalasopara reviews"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-teal-700 hover:text-teal-800 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards('right')}
            aria-label="Scroll next Nalasopara reviews"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-teal-700 hover:text-teal-800 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <a
            href={BRANCHES.nalasopara.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-700 hover:text-teal-800 whitespace-nowrap"
          >
            Verify on Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        role="region"
        aria-label="Highlighted 5-star customer reviews for Nalasopara branch"
        className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
      >
        {visibleReviews.map((review) => (
          <article
            key={review.rank}
            className="flex w-[295px] shrink-0 snap-start flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-teal-600 hover:bg-white sm:w-[340px]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5" aria-label="5 star rating">
                  <span className="text-sm leading-none tracking-tight text-amber-500" aria-hidden="true">
                    ★★★★★
                  </span>
                  <span className="text-xs font-bold text-slate-800 tabular-nums">5.0</span>
                </div>
                <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-teal-800 tabular-nums">
                  Top #{review.rank}
                </span>
              </div>

              <blockquote className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
            </div>

            <footer className="mt-4 border-t border-slate-200 pt-3">
              <div className="flex items-baseline justify-between gap-2">
                <cite className="not-italic font-display text-sm font-bold text-slate-900">
                  {review.author}
                </cite>
                <span className="text-[11px] font-medium text-teal-800">{review.locality}</span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500">{review.service}</p>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
