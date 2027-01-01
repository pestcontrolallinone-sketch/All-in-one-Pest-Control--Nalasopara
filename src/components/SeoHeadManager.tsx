import { useEffect } from 'react';
import { BUSINESS } from '../data/business';

interface SeoHeadManagerProps {
  seoTitle: string;
  metaDescription: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImageUrl?: string;
  ogImageAlt?: string;
  geoPlacename?: string;
  geoPosition?: string;
  robotsContent?: string;
  jsonLd: Record<string, unknown>;
}

function upsertMeta(attrName: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector(`meta[${attrName}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export default function SeoHeadManager({
  seoTitle,
  metaDescription,
  canonicalPath,
  ogType = 'website',
  ogImageUrl,
  ogImageAlt,
  geoPlacename = 'Nalasopara, Vasai-Virar, Maharashtra',
  geoPosition = '19.4182;72.8256',
  robotsContent = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  jsonLd,
}: SeoHeadManagerProps) {
  useEffect(() => {
    document.title = seoTitle;

    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : BUSINESS.domain;
    const fullCanonical = `${origin}${canonicalPath}`;
    const resolvedImage =
      ogImageUrl && /\.(jpe?g|png)$/i.test(ogImageUrl)
        ? ogImageUrl.replace(BUSINESS.domain, origin)
        : `${origin}/og-share.jpg`;
    const resolvedAlt = ogImageAlt || `${BUSINESS.brandName} — Verified Pest Control Services`;

    upsertMeta('name', 'description', metaDescription);
    upsertMeta('name', 'robots', robotsContent);
    upsertMeta('name', 'author', 'Mr. Vivek Kumar Jha');
    upsertMeta('name', 'geo.region', 'IN-MH');
    upsertMeta('name', 'geo.placename', geoPlacename);
    upsertMeta('name', 'geo.position', geoPosition);
    upsertMeta('name', 'ICBM', geoPosition.replace(';', ', '));
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:locale', 'en_IN');

    const graphNodes = Array.isArray((jsonLd as { '@graph'?: unknown[] })?.['@graph'])
      ? ((jsonLd as { '@graph': Record<string, unknown>[] })['@graph'])
      : [];
    const modNode = graphNodes.find((n) => typeof n?.dateModified === 'string');
    const pubNode = graphNodes.find((n) => typeof n?.datePublished === 'string');
    const blogNode = graphNodes.find((n) => n?.['@type'] === 'BlogPosting');
    if (typeof modNode?.dateModified === 'string') {
      const modIso = `${modNode.dateModified}T00:00:00+05:30`;
      upsertMeta('property', 'article:modified_time', modIso);
      upsertMeta('property', 'og:updated_time', modIso);
    }
    if (ogType === 'article' && typeof pubNode?.datePublished === 'string') {
      upsertMeta('property', 'article:published_time', `${pubNode.datePublished}T00:00:00+05:30`);
      const authorObj = blogNode?.author as { name?: string } | undefined;
      upsertMeta('property', 'article:author', authorObj?.name || 'Mr. Vivek Kumar Jha');
      if (typeof blogNode?.articleSection === 'string' && blogNode.articleSection.trim()) {
        upsertMeta('property', 'article:section', blogNode.articleSection.trim());
      }
    }

    upsertMeta('property', 'og:title', seoTitle);
    upsertMeta('property', 'og:description', metaDescription);
    upsertMeta('property', 'og:url', fullCanonical);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('property', 'og:image:secure_url', resolvedImage);
    upsertMeta('property', 'og:image:type', resolvedImage.endsWith('.png') ? 'image/png' : 'image/jpeg');
    upsertMeta('property', 'og:image:alt', resolvedAlt);
    upsertMeta('name', 'twitter:title', seoTitle);
    upsertMeta('name', 'twitter:description', metaDescription);
    upsertMeta('name', 'twitter:image', resolvedImage);
    upsertMeta('name', 'twitter:image:alt', resolvedAlt);

    let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', fullCanonical);

    let schemaEl = document.getElementById('dynamic-page-jsonld') as HTMLScriptElement | null;
    if (!schemaEl) {
      schemaEl = document.createElement('script');
      schemaEl.id = 'dynamic-page-jsonld';
      schemaEl.type = 'application/ld+json';
      document.head.appendChild(schemaEl);
    }
    schemaEl.textContent = JSON.stringify(jsonLd).replace(
      /pestcontrolallinone@gmail\.com/gi,
      'pestcontrolallinone\\u0040gmail.com'
    );
  }, [
    seoTitle,
    metaDescription,
    canonicalPath,
    ogType,
    ogImageUrl,
    ogImageAlt,
    geoPlacename,
    geoPosition,
    robotsContent,
    jsonLd,
  ]);

  return null;
}
