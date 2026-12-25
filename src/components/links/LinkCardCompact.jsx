import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';
import FaviconImage from '../common/FaviconImage';
import { extractDomain } from '../../utils/urlHelper';

export default function LinkCardCompact({ link }) {
  const { incrementClick, addToast } = useLinks();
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
    <div className="group relative rounded-2xl craft-card p-3.5 sm:p-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="w-9 h-9 sm:w-8 sm:h-8 rounded-xl surface-well flex items-center justify-center shrink-0">
          <FaviconImage url={link.url} icon={link.icon} title={link.title} className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1">
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => incrementClick(link.id)}
            className="text-xs font-semibold tracking-[-0.02em] text-tier-1 hover:text-[var(--theme-accent)] flex items-center gap-1 truncate leading-snug transition-colors duration-200 studio-focus rounded py-0.5 group/link"
          >
            <span className="truncate">{link.title}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-tier-3 group-hover/link:text-[var(--theme-accent)] opacity-75 sm:opacity-0 sm:group-hover/link:opacity-100 transition-opacity duration-200 shrink-0" />
          </a>
          <p className="text-[11px] font-mono text-tier-3 truncate mt-0.5">
            {domain}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] p-2 sm:p-1.5 rounded-xl text-tier-3 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] flex items-center justify-center transition-all duration-200 active:scale-[0.98] studio-focus shrink-0"
        title="Copy URL"
        aria-label="Copy URL"
      >
        {copied ? (
          <Check className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-500 stroke-[2.5]" />
        ) : (
          <Copy className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
        )}
      </button>
    </div>
  );
}
