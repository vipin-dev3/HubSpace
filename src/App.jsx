import React, { useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/dashboard/Header';
import StatsOverview from './components/dashboard/StatsOverview';
import FilterBar from './components/dashboard/FilterBar';
import EmptyState from './components/dashboard/EmptyState';
import CategorySection from './components/links/CategorySection';
import AddEditLinkModal from './components/modals/AddEditLinkModal';
import ImportExportModal from './components/modals/ImportExportModal';
import ToastContainer from './components/common/Toast';
import LoginPage from './components/auth/LoginPage';
import { useLinks, useAuth } from './hooks/useContexts';

export default function App() {
  const { isAuthenticated } = useAuth();
  const { categories, filteredLinks, selectedCategory } = useLinks();

  // Group filtered links by category
  const linksByCategory = useMemo(() => {
    const map = {};
    categories.forEach((cat) => {
      map[cat.id] = [];
    });

    filteredLinks.forEach((link) => {
      if (map[link.categoryId]) {
        map[link.categoryId].push(link);
      } else {
        map[link.categoryId] = [link];
      }
    });

    return map;
  }, [categories, filteredLinks]);

  // Categories to display based on selected filter
  const visibleCategories = useMemo(() => {
    if (selectedCategory !== 'all') {
      return categories.filter((cat) => cat.id === selectedCategory);
    }

    return categories.filter((cat) => (linksByCategory[cat.id]?.length || 0) > 0);
  }, [categories, selectedCategory, linksByCategory]);

  if (!isAuthenticated) {
    return (
      <MotionConfig reducedMotion="user">
        <LoginPage />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] flex flex-col theme-canvas relative">
        {/* Subtle Architectural Dot Field & Soft Studio Ambient Light */}
        <div className="fixed inset-0 pointer-events-none z-0 bg-grid-pattern opacity-40 dark:opacity-50" />
        <div className="ambient-light-cone" />

        {/* Header & Mobile Thumb Dock */}
        <Header />

        {/* Main Content Area */}
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8 md:pb-16">
          <StatsOverview />
          <FilterBar />

          {filteredLinks.length === 0 || visibleCategories.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {visibleCategories.map((category) => (
                <CategorySection
                  key={category.id}
                  category={category}
                  links={linksByCategory[category.id] || []}
                />
              ))}
            </div>
          )}
        </main>

        {/* Studio Footer (extra bottom clearance for mobile thumb dock) */}
        <footer className="relative z-10 border-t border-[var(--theme-border)] pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-6 text-xs craft-panel">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-tier-1 tracking-[-0.03em]">HubSpace</span>
              <span className="text-tier-3">/</span>
              <span className="text-[11px] text-tier-2">Curated Web & Developer Directory</span>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-mono tabular-nums text-tier-3">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Local Vault
              </span>
              <span>/</span>
              <span>Zero Tracking</span>
            </div>
          </div>
        </footer>

        {/* Modals & Floating Overlays */}
        <AddEditLinkModal />
        <ImportExportModal />
        <ToastContainer />
      </div>
    </MotionConfig>
  );
}
