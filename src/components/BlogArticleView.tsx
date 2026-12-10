import { ArrowLeft, ArrowRight, ChevronRight, MessageCircle, Phone } from 'lucide-react';
import { BRANCHES } from '../data/business';
import { BlogPostRecord } from '../types/seo';
import ResilientImage from './ResilientImage';
import FaqAccordion from './FaqAccordion';

interface BlogArticleViewProps {
  post: BlogPostRecord;
  onNavigate: (url: string) => void;
}

export default function BlogArticleView({ post, onNavigate }: BlogArticleViewProps) {
  const branch = BRANCHES[post.primaryBranchId];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  return (
    <article className="pb-20">
      <header className="border-b border-slate-200 bg-white pt-8 pb-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-teal-700 hover:underline">
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            <a href="/blog/" onClick={(e) => handleNav(e, '/blog/')} className="hover:text-teal-700 hover:underline">
              Blog
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-800">{post.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <time dateTime="2026-12-09" className="font-medium text-teal-800">
              Updated Dec 2026
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {post.authorName}</span>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {post.h1}
          </h1>

          <div data-aio-summary="true" className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-700">Key Takeaway</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{post.aeoSummary}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-10 max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
        <ResilientImage
          image={post.image}
          priority={true}
          className="h-72 w-full object-cover sm:h-96"
          showCaption={true}
        />

        {post.sections.map((sec) => (
          <section key={sec.h2} className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">{sec.h2}</h2>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
            {sec.h3Sections?.map((sub) => (
              <div key={sub.h3} className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
                <h3 className="font-display text-base font-bold text-slate-900">{sub.h3}</h3>
                <p className="text-sm leading-relaxed text-slate-700">{sub.body}</p>
                {sub.bullets && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                    {sub.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}

        <FaqAccordion faqs={post.faqs} />

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Need an On-Site Inspection?</h2>
          <p className="text-sm text-slate-600">
            Speak directly with our {branch.name} team — Open 24/7 (Monday – Sunday) for practical inspection advice or urgent visits.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${branch.phoneDigits}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 tabular-nums"
            >
              <Phone className="h-4 w-4" />
              Call {branch.phone}
            </a>
            <a
              href={branch.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4 text-teal-700" />
              WhatsApp {branch.shortName}
            </a>
          </div>
          <div className="border-t border-slate-200 pt-4 flex flex-wrap gap-4 text-sm">
            {post.internalLinks.map((lnk) => (
              <a
                key={lnk.url}
                href={lnk.url}
                onClick={(e) => handleNav(e, lnk.url)}
                className="inline-flex items-center gap-1 font-medium text-teal-700 hover:underline"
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
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-teal-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all blog guides
          </a>
        </div>
      </div>
    </article>
  );
}
