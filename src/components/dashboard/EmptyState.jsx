import React from 'react';
import { SearchX, Plus, RotateCcw } from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';

export default function EmptyState() {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, setSelectedTag, setModalState } = useLinks();

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedTag(null);
  };

  const handleOpenAddModal = () => {
    setModalState((prev) => ({
      ...prev,
      addEditOpen: true,
      editingLink: null,
      preselectedCategory: selectedCategory !== 'all' ? selectedCategory : null,
    }));
  };

  return (
    <div className="py-12 sm:py-16 px-6 sm:px-8 text-center max-w-md mx-auto rounded-2xl craft-card">
      <div className="w-14 h-14 mx-auto mb-6 rounded-2xl surface-well text-tier-2 flex items-center justify-center">
        <SearchX className="w-6 h-6" />
      </div>

      <h3 className="text-fluid-heading font-semibold text-tier-1 mb-2 tracking-[-0.03em]">
        No Matching Resources Found
      </h3>

      <p className="text-xs sm:text-sm text-tier-2 leading-relaxed mb-6">
        {searchQuery
          ? `No bookmarks match "${searchQuery}". Try another keyword or reset your filters.`
          : 'No bookmarks exist for the currently selected filter.'}
      </p>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <button
          onClick={handleClearFilters}
          className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-medium text-tier-2 hover:text-[var(--theme-text-1)] surface-well hover:border-[var(--theme-border-hover)] transition-all duration-200 active:scale-[0.98] studio-focus flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>

        <button
          onClick={handleOpenAddModal}
          className="btn-focal min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 active:scale-[0.98] studio-focus flex items-center justify-center gap-2"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Node</span>
        </button>
      </div>
    </div>
  );
}
