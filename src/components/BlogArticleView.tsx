import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { BRANCHES, BUSINESS } from '../data/business';
import { getPageDates } from '../data/pageDates';
import { buildAreaWhatsAppUrl } from '../data/whatsappAutomation';
import { BlogPostRecord } from '../types/seo';
import ResilientImage from './ResilientImage';
import FaqAccordion from './FaqAccordion';

interface BlogArticleViewProps {
  post: BlogPostRecord;
  onNavigate: (url: string) => void;
}

export default function BlogArticleView({ post, onNavigate }: BlogArticleViewProps) {
  const branch = BRANCHES[post.primaryBranchId];
  const dates = getPageDates(post.url, post.publishedDate);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  const handleCopyWish = async (idx: number, text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedIdx(idx);
      window.setTimeout(() => {
        setCopiedIdx((curr) => (curr === idx ? null : curr));
      }, 2200);
    } catch {
      setCopiedIdx(null);
    }
  };

  const sharePageUrl = `${BUSINESS.domain}${post.url}`;
  const isWideHero = post.image.src.endsWith('.jpg') && post.image.src.includes('happy-new-year-2027');

  return (
    <article className="pb-20">
      <header className="border-b border-slate-200 bg-white pt-8 pb-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
          >
            <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-teal-700 hover:underline">
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            <a
              href="/blog/"
              onClick={(e) => handleNav(e, '/blog/')}
              className="hover:text-teal-700 hover:underline"
            >
              Blog
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-800">{post.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-gold-700">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={dates.dateModified} className="font-medium text-teal-800 tabular-nums">
              Updated {dates.displayModified}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <a
              href="/owner-vivek-kumar-jha/"
              onClick={(e) => handleNav(e, '/owner-vivek-kumar-jha/')}
              className="font-medium text-slate-700 hover:text-teal-800 hover:underline underline-offset-2"
            >
              By {post.authorName} ({post.authorRole})
            </a>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            {post.h1}
          </h1>

          <div
            data-aio-summary="true"
            className="border-t border-gold-500/70 bg-slate-50 px-5 py-4 rounded-b-xl"
          >
            <p className="text-xs font-semibold text-gold-700">Key Takeaway</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {post.aeoSummary}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-10 max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="premium-surface overflow-hidden rounded-xl">
          <ResilientImage
            image={post.image}
            priority={true}
            borderless={true}
            className={
              isWideHero
                ? 'aspect-[16/9] w-full object-cover object-center'
                : 'aspect-[4/3] w-full max-h-[520px] object-cover'
            }
            sizes="(max-width: 1024px) 94vw, 896px"
            showCaption={true}
          />
        </div>

        {(post.sections.length > 0 || post.shareableWishes?.length || post.comparisonTable || post.faqs.length > 0) && (
          <nav
            aria-label="On This Page"
            className="border-y border-slate-200 py-4"
          >
            <p className="text-xs font-semibold text-gold-700">On This Page</p>
            <ul className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-teal-800">
              {post.sections.map((sec, idx) => (
                <li key={sec.h2}>
                  <a
                    href={`#sec-${idx}`}
                    className="hover:text-slate-950 hover:underline decoration-gold-500 underline-offset-4"
                  >
                    {sec.h2}
                  </a>
                </li>
              ))}
              {post.shareableWishes && post.shareableWishes.length > 0 && (
                <li>
                  <a
                    href="#wishes"
                    className="hover:text-slate-950 hover:underline decoration-gold-500 underline-offset-4"
                  >
                    Copy &amp; Share Wishes
                  </a>
                </li>
              )}
              {post.comparisonTable && (
                <li>
                  <a
                    href="#comparison"
                    className="hover:text-slate-950 hover:underline decoration-gold-500 underline-offset-4"
                  >
                    2027 Calendar Table
                  </a>
                </li>
              )}
              {post.faqs.length > 0 && (
                <li>
                  <a
                    href="#faqs"
                    className="hover:text-slate-950 hover:underline decoration-gold-500 underline-offset-4"
                  >
                    FAQs ({post.faqs.length})
                  </a>
                </li>
              )}
            </ul>
          </nav>
        )}

        {post.sections.map((sec, idx) => (
          <section key={sec.h2} id={`sec-${idx}`} className="space-y-4 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
              {sec.h2}
            </h2>
            {sec.paragraphs.map((p, idxP) => (
              <p key={idxP} className="text-base leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
            {sec.h3Sections?.map((sub) => (
              <div
                key={sub.h3}
                className="border-t border-gold-500/50 bg-white px-6 py-5 rounded-b-xl premium-surface space-y-2.5"
              >
                <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg">
                  {sub.h3}
                </h3>
                <p className="text-sm leading-relaxed text-slate-700">{sub.body}</p>
                {sub.bullets && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-700">
                    {sub.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Inline Wishes Showcase right after the Wishes intro section (idx === 1) */}
            {idx === 1 && post.shareableWishes && post.shareableWishes.length > 0 && (
              <div id="wishes" className="scroll-mt-24 pt-4 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-gold-700">
                    Ready-to-Send Wishes · 1-Click Copy &amp; WhatsApp Share
                  </p>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Happy New Year 2027! Read heartfelt wishes & our healthy pest-free home guide: ${sharePageUrl}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-700 underline decoration-gold-500 underline-offset-4"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    Share this post on WhatsApp
                  </a>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {post.shareableWishes.map((wish, wIdx) => {
                    const isCopied = copiedIdx === wIdx;
                    return (
                      <div
                        key={wish.title}
                        className="premium-surface flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 space-y-4"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-gold-700">{wish.audience}</span>
                            <span className="font-medium text-slate-500">{wish.language}</span>
                          </div>
                          <h3 className="font-display text-base font-bold text-slate-900">
                            {wish.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-slate-700">{wish.message}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                          <button
                            type="button"
                            onClick={() => handleCopyWish(wIdx, wish.message)}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-gold-400/45 bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-900 cursor-pointer whitespace-nowrap"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-gold-300" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-gold-300" />
                                Copy Wish
                              </>
                            )}
                          </button>
                          <a
                            href={`https://wa.me/?text=${encodeURIComponent(
                              `${wish.message}\n\n${sharePageUrl}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-teal-700" />
                            Send on WhatsApp
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Inline Editorial Gallery right after the 7 Resolutions section (idx === 2) */}
            {idx === 2 && post.galleryImages && post.galleryImages.length > 0 && (
              <div className="grid grid-cols-1 gap-6 pt-4 md:grid-cols-2">
                {post.galleryImages.map((img) => (
                  <div key={img.filename} className="premium-surface overflow-hidden rounded-xl">
                    <ResilientImage
                      image={img}
                      borderless={true}
                      className="aspect-[4/3] w-full object-cover"
                      sizes="(max-width: 768px) 92vw, 430px"
                      showCaption={true}
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}

        {post.comparisonTable && (
          <section
            id="comparison"
            data-aio-table="true"
            className="premium-surface rounded-xl border border-slate-200 bg-white overflow-hidden scroll-mt-24"
          >
            <div className="border-b border-gold-400/25 bg-slate-950 px-6 py-5 text-white">
              <p className="text-xs font-semibold text-gold-300">Quick Reference Guide</p>
              <h2 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                {post.comparisonTable.caption}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="sr-only">{post.comparisonTable.caption}</caption>
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    {post.comparisonTable.headers.map((head) => (
                      <th key={head} scope="col" className="px-5 py-3.5">
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {post.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/70">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-5 py-3.5 align-top ${
                            cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <div id="faqs" className="scroll-mt-24">
          <FaqAccordion faqs={post.faqs} />
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-gold-400/20 bg-slate-950 p-7 text-white sm:p-9 space-y-5">
          <div aria-hidden="true" className="premium-hairline-top absolute inset-x-0 top-0" />
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gold-300">Open 24/7 (Monday – Sunday)</p>
            <h2 className="font-display text-2xl font-bold text-white">
              Need an Inspection or 2027 AMC Plan?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Speak directly with our {branch.name} team — honest on-site inspection first, upfront quote before work, and low-odor options across Nalasopara, Vasai, Virar, Naigaon, Thane &amp; Mumbai.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${branch.phoneDigits}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-gold-300/45 bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-600 tabular-nums whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-gold-200" />
              Call {branch.phone}
            </a>
            <a
              href={buildAreaWhatsAppUrl({
                branchId: branch.id,
                serviceName: post.h1,
                pagePath: post.url,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-gold-300/60 hover:bg-slate-800 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 text-gold-300" />
              WhatsApp {branch.shortName}
            </a>
          </div>
          <div className="border-t border-white/15 pt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {post.internalLinks.map((lnk) => (
              <a
                key={lnk.url}
                href={lnk.url}
                onClick={(e) => handleNav(e, lnk.url)}
                className="inline-flex items-center gap-1 font-medium text-gold-300 hover:text-white hover:underline underline-offset-4"
              >
                <span>{lnk.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <a
            href="/blog/"
            onClick={(e) => handleNav(e, '/blog/')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-teal-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all blog guides
          </a>
        </div>
      </div>
    </article>
  );
}
