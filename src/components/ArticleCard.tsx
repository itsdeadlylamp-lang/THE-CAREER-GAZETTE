import { useState, type ReactNode } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ArticleCardProps {
  kicker: string;
  headline: string;
  summary: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  to?: string;
  actionLabel?: string;
  footer?: ReactNode;
  className?: string;
}

export function ArticleCard({
  kicker,
  headline,
  summary,
  imageUrl,
  imageAlt,
  imageCaption,
  to,
  actionLabel = 'Read Dispatch',
  footer,
  className = '',
}: ArticleCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`broadsheet-card p-5 sm:p-6 flex flex-col justify-between gap-4 ${className}`}
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91] mb-2">
          {kicker}
        </p>

        {imageUrl && (
          <figure className="mb-4">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#D6CFC1] dark:border-[#38322B] bg-[#EFE9DC] dark:bg-[#1A1714]">
              {!imgFailed ? (
                <img
                  src={imageUrl}
                  alt={imageAlt || headline}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#EFE9DC] dark:bg-[#1A1714]">
                  <BookOpen className="w-7 h-7 text-[#C53A13] dark:text-[#EB6842] mb-2" />
                  <span className="font-serif text-sm font-semibold text-[#151412] dark:text-[#F4EFE6]">{headline}</span>
                </div>
              )}
            </div>
            {imageCaption && (
              <figcaption className="mt-1.5 font-serif text-xs italic text-[#5C574E] dark:text-[#A89F91]">
                {imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-snug text-balance mb-2.5">
          {headline}
        </h3>
        <p className="text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">{summary}</p>
      </div>

      {(to || footer) && (
        <div className="pt-3 border-t border-[#EAE2D2] dark:border-[#2E2924] flex items-center justify-between gap-3">
          {footer ? (
            footer
          ) : (
            <Link
              to={to || '/'}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842] hover:text-[#151412] dark:hover:text-[#F4EFE6] transition-colors whitespace-nowrap"
            >
              {actionLabel}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      )}
    </article>
  );
}
