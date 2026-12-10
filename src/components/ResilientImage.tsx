import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { ImageSeoSpec } from '../types/seo';

interface ResilientImageProps {
  image: ImageSeoSpec;
  className?: string;
  showCaption?: boolean;
  borderless?: boolean;
  priority?: boolean;
  width?: number;
  height?: number;
}

export default function ResilientImage({
  image,
  className = 'h-64 w-full object-cover',
  showCaption = true,
  borderless = false,
  priority = false,
  width = 1200,
  height = 900,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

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
          alt={image.alt}
          title={image.caption}
          width={width}
          height={height}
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
