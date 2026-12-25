import React, { useMemo } from 'react';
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

    // "all": show categories that have matching links
    return categories.filter((cat) => (linksByCategory[cat.id]?.length || 0) > 0);
  }, [categories, selectedCategory, linksByCategory]);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen flex flex-col theme-canvas relative">
      {/* Subtle Architectural Dot Field & Soft Studio Ambient Light */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid-pattern opacity-40 dark:opacity-50" />
      <div className="ambient-light-cone" />

      {/* Header */}
      <Header />

      {/* Main Content Area (8px spacing rhythm) */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Top Metrics Bar */}
        <StatsOverview />

        {/* Command Search Bar & Category Navigation */}
        <FilterBar />

        {/* Categorized Sections */}
        {filteredLinks.length === 0 || visibleCategories.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-8">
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

      {/* Studio Footer */}
      <footer className="relative z-10 border-t border-[var(--theme-border)] py-6 text-xs craft-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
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
  );
}
