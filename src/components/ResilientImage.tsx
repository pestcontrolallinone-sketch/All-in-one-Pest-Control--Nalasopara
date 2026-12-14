import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { getResponsiveImageMeta } from '../data/business';
import { ImageSeoSpec } from '../types/seo';

interface ResilientImageProps {
  image: ImageSeoSpec;
  className?: string;
  showCaption?: boolean;
  borderless?: boolean;
  priority?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
}

export default function ResilientImage({
  image,
  className = 'aspect-[4/3] w-full object-cover',
  showCaption = true,
  borderless = false,
  priority = false,
  width,
  height,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const meta = getResponsiveImageMeta(image.src);
  const resolvedWidth = width ?? meta.width;
  const resolvedHeight = height ?? meta.height;

  return (
    <figure
      className={
        borderless
          ? 'overflow-hidden bg-slate-100'
          : 'overflow-hidden rounded-xl border border-slate-200 bg-slate-100'
      }
    >
      {!failed ? (
        <img
          src={image.src}
          srcSet={meta.srcSet}
          sizes={meta.srcSet ? sizes : undefined}
          alt={image.alt}
          title={image.caption}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      ) : (
        <div
          className={`${className} flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-teal-50 p-6 text-center`}
        >
          <ShieldCheck className="h-8 w-8 text-teal-700" />
          <p className="text-sm font-medium text-slate-700">{image.alt}</p>
        </div>
      )}
      {showCaption && (
        <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-600">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}
