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
import { useMediaQuery } from '../../hooks/useMediaQuery';
import ThemeSelector from '../common/ThemeSelector';
import BrandLogo from '../common/BrandLogo';

const VIEW_MODES = [
  { id: 'detailed', icon: Grid3X3, title: 'Detailed Cards View', label: 'Detailed cards view' },
  { id: 'compact', icon: LayoutGrid, title: 'Compact Grid View', label: 'Compact grid view' },
  { id: 'list', icon: List, title: 'List View', label: 'List view' },
];

export default function Header() {
  const { logout } = useAuth();
  const { viewMode, setViewMode, setModalState } = useLinks();
  const isMobile = useMediaQuery('(max-width: 767px)');

  const viewButtonClass = (isActive) =>
    `min-h-[40px] min-w-[40px] md:min-h-[32px] md:min-w-[32px] p-2 md:p-1.5 rounded-lg text-xs font-medium flex items-center justify-center transition-all duration-200 active:scale-[0.98] studio-focus ${
      isActive
        ? 'bg-[var(--theme-card)] text-[var(--theme-accent)] shadow-fine border border-[var(--theme-border)]'
        : 'text-tier-3 hover:text-[var(--theme-text-1)] border border-transparent'
    }`;

  const renderViewSwitcher = () => (
    <div className="flex items-center p-1 rounded-xl surface-well gap-0.5 shrink-0">
      {VIEW_MODES.map(({ id, icon: Icon, title, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => setViewMode(id)}
          className={viewButtonClass(viewMode === id)}
          title={title}
          aria-label={label}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );

  const renderSyncButton = () => (
    <button
      type="button"
      onClick={() => setModalState((prev) => ({ ...prev, importExportOpen: true }))}
      className="min-h-[44px] min-w-[44px] md:min-h-[36px] md:min-w-0 px-3 py-2 rounded-xl text-xs font-medium surface-well text-tier-2 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)] transition-all duration-200 active:scale-[0.98] studio-focus flex items-center justify-center gap-1.5 shrink-0"
      title="Backup / Restore Bookmarks (JSON)"
    >
      <DownloadCloud className="w-4 h-4 md:w-3.5 md:h-3.5" />
      <span className="hidden xl:inline text-[11px] font-mono">Sync</span>
    </button>
  );

  const renderNewLinkButton = () => (
    <button
      type="button"
      onClick={() =>
        setModalState((prev) => ({
          ...prev,
          addEditOpen: true,
          editingLink: null,
          preselectedCategory: null,
        }))
      }
      className="btn-focal min-h-[44px] md:min-h-[36px] flex items-center justify-center gap-1.5 px-4 md:px-3.5 py-2 rounded-xl font-medium text-xs transition-all duration-200 active:scale-[0.98] studio-focus shrink-0"
    >
      <Plus className="w-4 h-4 md:w-3.5 md:h-3.5 stroke-[2.5]" />
      <span>New Link</span>
    </button>
  );

  return (
    <>
      <header className="sticky top-0 z-40 craft-panel border-b border-[var(--theme-border)] safe-top-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3 sm:gap-6">
            {/* Brand Identity */}
            <div className="flex items-center gap-3 min-w-0">
              <BrandLogo className="w-9 h-9 rounded-xl shrink-0" />
              <div className="min-w-0">
                <h1 className="text-fluid-brand font-semibold tracking-[-0.03em] text-tier-1 leading-none truncate">
                  HubSpace
                </h1>
                <p className="text-[11px] text-tier-3 hidden md:block mt-1 truncate">
                  Curated Digital Intelligence & Resources
                </p>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              {!isMobile && (
                <>
                  {renderViewSwitcher()}
                  {renderSyncButton()}
                </>
              )}

              <ThemeSelector align="right" />

              <div className="flex items-center gap-1.5 pl-1.5 md:pl-2 border-l border-[var(--theme-border)]">
                <div className="hidden lg:flex items-center gap-2 px-2.5 py-1.5 rounded-xl surface-well text-[11px] font-mono text-tier-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Dracula</span>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  className="min-h-[44px] min-w-[44px] md:min-h-[36px] md:min-w-[36px] p-2 rounded-xl text-xs font-medium text-tier-3 hover:text-rose-500 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 flex items-center justify-center transition-all duration-200 active:scale-[0.98] studio-focus"
                  title="Sign Out (Dracula)"
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>

              {!isMobile && renderNewLinkButton()}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile (< md) Thumb-First Bottom Navigation Dock */}
      {isMobile && (
        <nav
          aria-label="Mobile quick actions"
          className="fixed bottom-0 inset-x-0 z-40 craft-panel border-t border-[var(--theme-border)] safe-bottom-dock pt-2 px-4 shadow-elevated dark:shadow-elevated-dark"
          style={{ backgroundColor: 'var(--theme-card)' }}
        >
          <div className="max-w-lg mx-auto flex items-center justify-between gap-2">
            {renderViewSwitcher()}
            <div className="flex items-center gap-2 shrink-0">
              {renderSyncButton()}
              {renderNewLinkButton()}
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
