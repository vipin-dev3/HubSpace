import React from 'react';
import {
  Plus,
  LayoutGrid,
  Grid3X3,
  List,
  DownloadCloud,
  LogOut,
} from 'lucide-react';
import { useLinks, useAuth } from '../../hooks/useContexts';
import ThemeSelector from '../common/ThemeSelector';
import BrandLogo from '../common/BrandLogo';

export default function Header() {
  const { logout } = useAuth();
  const {
    viewMode,
    setViewMode,
    setModalState,
  } = useLinks();

  const viewButtonClass = (isActive) =>
    `p-1.5 rounded-lg text-xs font-medium transition-all duration-200 active:scale-[0.98] studio-focus ${
      isActive
        ? 'bg-[var(--theme-card)] text-[var(--theme-accent)] shadow-fine border border-[var(--theme-border)]'
        : 'text-tier-3 hover:text-[var(--theme-text-1)] border border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-40 craft-panel border-b border-[var(--theme-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4 sm:gap-6">
          {/* Brand Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <BrandLogo className="w-9 h-9 rounded-xl" />
            <div>
              <h1 className="text-base sm:text-lg font-semibold tracking-[-0.03em] text-tier-1 leading-none">
                HubSpace
              </h1>
              <p className="text-[11px] text-tier-3 hidden md:block mt-1">
                Curated Digital Intelligence & Resources
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* View Switcher Segmented Control */}
            <div className="flex items-center p-1 rounded-xl surface-well gap-0.5">
              <button
                onClick={() => setViewMode('detailed')}
                className={viewButtonClass(viewMode === 'detailed')}
                title="Detailed Cards View"
                aria-label="Detailed cards view"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setViewMode('compact')}
                className={viewButtonClass(viewMode === 'compact')}
                title="Compact Grid View"
                aria-label="Compact grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>

              <button
                onClick={() => setViewMode('list')}
                className={viewButtonClass(viewMode === 'list')}
                title="List View"
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Backup / Restore Button */}
            <button
              onClick={() => setModalState((prev) => ({ ...prev, importExportOpen: true }))}
              className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-medium surface-well text-tier-2 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)] transition-all duration-200 active:scale-[0.98] studio-focus flex items-center gap-1.5"
              title="Backup / Restore Bookmarks (JSON)"
            >
              <DownloadCloud className="w-3.5 h-3.5" />
              <span className="hidden xl:inline text-[11px] font-mono">Sync</span>
            </button>

            {/* Theme Selector */}
            <ThemeSelector align="right" />

            {/* Session & Logout */}
            <div className="flex items-center gap-1.5 pl-2 border-l border-[var(--theme-border)]">
              <div className="hidden lg:flex items-center gap-2 px-2.5 py-1.5 rounded-xl surface-well text-[11px] font-mono text-tier-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Dracula</span>
              </div>

              <button
                onClick={logout}
                className="p-2 rounded-xl text-xs font-medium text-tier-3 hover:text-rose-500 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all duration-200 active:scale-[0.98] studio-focus"
                title="Sign Out (Dracula)"
                aria-label="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            {/* Primary Focal Action */}
            <button
              onClick={() =>
                setModalState((prev) => ({
                  ...prev,
                  addEditOpen: true,
                  editingLink: null,
                  preselectedCategory: null,
                }))
              }
              className="btn-focal flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-medium text-xs transition-all duration-200 active:scale-[0.98] studio-focus"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>New Link</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
