import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';
import FaviconImage from '../common/FaviconImage';
import { extractDomain } from '../../utils/urlHelper';

function formatMonthYear(iso) {
  if (!iso || Number.isNaN(Date.parse(iso))) return null;
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

export default function LinkCardDetailed({ link }) {
  const { incrementClick, setSelectedTag, addToast } = useLinks();
  const [copied, setCopied] = useState(false);

  const isProject = link.categoryId === 'my-projects';
  const domain = extractDomain(link.url);
  const formattedDate = formatMonthYear(link.createdAt);

  const handleCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(link.url);
    setCopied(true);
    addToast(`Copied: ${domain}`, 'success');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleTagClick = (e, tag) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedTag(tag);
  };

  return (
    <article className="group relative rounded-2xl craft-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 sm:gap-4 mb-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl surface-well flex items-center justify-center shrink-0">
              <FaviconImage url={link.url} icon={link.icon} title={link.title} className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => incrementClick(link.id)}
                className="text-sm font-semibold tracking-[-0.02em] text-tier-1 hover:text-[var(--theme-accent)] transition-colors duration-200 flex items-center gap-1.5 leading-snug studio-focus rounded py-0.5"
              >
                <span className="truncate">{link.title}</span>
              </a>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-[11px] font-mono text-tier-3 truncate">
                  {domain}
                </p>
                {isProject && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md surface-well text-amber-500 shrink-0">
                    Project
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] p-2 sm:p-1.5 rounded-xl text-tier-3 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] flex items-center justify-center transition-all duration-200 active:scale-[0.98] studio-focus shrink-0"
            title="Copy URL"
            aria-label="Copy link"
          >
            {copied ? (
              <Check className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-500 stroke-[2.5]" />
            ) : (
              <Copy className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            )}
          </button>
        </div>

        <p className="text-xs text-tier-2 line-clamp-2 leading-relaxed mb-5 sm:mb-6">
          {link.description || 'No description provided.'}
        </p>
      </div>

      <div className="pt-4 border-t border-[var(--theme-border)] space-y-3 sm:space-y-4">
        {link.tags && link.tags.length > 0 && (
          <div className="flex items-center gap-2 sm:gap-1.5 flex-wrap">
            {link.tags.slice(0, 3).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={(e) => handleTagClick(e, tag)}
                className="min-h-[34px] sm:min-h-0 text-[11px] sm:text-[10px] font-mono px-2.5 py-1 sm:px-2 sm:py-0.5 rounded-lg surface-well text-tier-3 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)] transition-all duration-200 active:scale-[0.98] studio-focus"
                title={`Filter by tag #${tag}`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-[11px] font-mono tabular-nums text-tier-3">
            {formattedDate || ''}
          </span>

          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => incrementClick(link.id)}
            className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 px-4 py-2 sm:px-3.5 sm:py-1.5 rounded-xl surface-well hover:border-[var(--theme-border-hover)] text-tier-1 font-medium text-xs transition-all duration-200 active:scale-[0.98] studio-focus group/open"
          >
            <span>Launch</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-tier-3 group-hover/open:text-[var(--theme-accent)] group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5 transition-all duration-200" />
          </a>
        </div>
      </div>
    </article>
  );
}
