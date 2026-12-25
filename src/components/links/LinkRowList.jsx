import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';
import FaviconImage from '../common/FaviconImage';
import { extractDomain } from '../../utils/urlHelper';

export default function LinkRowList({ link }) {
  const { incrementClick, setSelectedTag, addToast } = useLinks();
  const [copied, setCopied] = useState(false);

  const domain = extractDomain(link.url);

  const handleCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(link.url);
    setCopied(true);
    addToast(`Copied: ${domain}`, 'success');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="group rounded-2xl craft-card p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
        <div className="w-9 h-9 sm:w-8 sm:h-8 rounded-xl surface-well flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
          <FaviconImage url={link.url} icon={link.icon} title={link.title} className="w-4 h-4" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => incrementClick(link.id)}
              className="text-sm font-semibold tracking-[-0.02em] text-tier-1 hover:text-[var(--theme-accent)] inline-flex items-center gap-1 truncate max-w-full transition-colors duration-200 studio-focus rounded"
            >
              <span className="truncate">{link.title}</span>
            </a>
            <span className="text-[11px] font-mono text-tier-3 truncate">
              {domain}
            </span>
          </div>

          <p className="text-xs text-tier-2 line-clamp-2 sm:line-clamp-none sm:truncate mt-1 sm:mt-0.5">
            {link.description || 'No description provided.'}
          </p>
        </div>
      </div>

      {/* Tags (Desktop) */}
      <div className="hidden lg:flex items-center gap-1.5 shrink-0 max-w-xs overflow-hidden">
        {link.tags?.slice(0, 3).map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className="text-[10px] font-mono px-2 py-0.5 rounded-lg surface-well text-tier-3 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)] transition-all duration-200 active:scale-[0.98] studio-focus"
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Actions (stacked bottom row on mobile for thumb ergonomics, inline on sm+) */}
      <div className="flex items-center justify-between sm:justify-end gap-2 pt-2 border-t border-[var(--theme-border)] sm:pt-0 sm:border-t-0 shrink-0">
        <div className="flex sm:hidden items-center gap-1.5 overflow-x-auto no-scrollbar">
          {link.tags?.slice(0, 2).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className="min-h-[32px] text-[10px] font-mono px-2 py-1 rounded-lg surface-well text-tier-3 shrink-0"
            >
              #{tag}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] p-2 rounded-xl text-tier-3 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] flex items-center justify-center transition-all duration-200 active:scale-[0.98] studio-focus"
            title="Copy URL"
            aria-label="Copy URL"
          >
            {copied ? (
              <Check className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-500 stroke-[2.5]" />
            ) : (
              <Copy className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            )}
          </button>

          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => incrementClick(link.id)}
            className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 px-4 py-2 sm:px-3 sm:py-1.5 rounded-xl surface-well hover:border-[var(--theme-border-hover)] text-tier-1 font-medium text-xs transition-all duration-200 active:scale-[0.98] studio-focus group/launch"
          >
            <span>Open</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-tier-3 group-hover/launch:text-[var(--theme-accent)] group-hover/launch:translate-x-0.5 group-hover/launch:-translate-y-0.5 transition-all duration-200" />
          </a>
        </div>
      </div>
    </div>
  );
}
