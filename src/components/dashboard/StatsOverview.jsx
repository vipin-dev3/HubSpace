import React from 'react';
import { Layers, Link2 } from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';

export default function StatsOverview() {
  const { links, categories } = useLinks();

  return (
    <div className="mb-6 sm:mb-8 craft-panel rounded-2xl p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
        <div className="flex items-center gap-4 sm:gap-12">
          {/* Metric 1: Total Links */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl surface-well flex items-center justify-center text-tier-2 shrink-0">
              <Link2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-tier-3 whitespace-nowrap">
                Total Nodes
              </p>
              <p className="text-fluid-metric font-semibold font-mono tabular-nums tracking-[-0.03em] text-tier-1 mt-0.5">
                {links.length}
              </p>
            </div>
          </div>

          <div className="w-px h-8 bg-[var(--theme-border)]" />

          {/* Metric 2: Categories */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl surface-well flex items-center justify-center text-tier-2 shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-tier-3 whitespace-nowrap">
                Categories
              </p>
              <p className="text-fluid-metric font-semibold font-mono tabular-nums tracking-[-0.03em] text-tier-1 mt-0.5">
                {categories.length}
              </p>
            </div>
          </div>
        </div>

        {/* Calm Studio Status Metadata */}
        <div className="hidden md:flex items-center gap-2.5 px-3.5 py-2 rounded-xl surface-well text-[11px] font-mono tabular-nums text-tier-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Client Vault Ready</span>
        </div>
      </div>
    </div>
  );
}
