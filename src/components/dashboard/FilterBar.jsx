import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Layers,
  Tag,
  RotateCcw,
  Check,
  SlidersHorizontal,
} from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';
import CategoryIcon from '../common/CategoryIcon';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';

export default function FilterBar() {
  const {
    categories,
    links,
    filteredLinks,
    selectedCategory,
    setSelectedCategory,
    selectedTag,
    setSelectedTag,
    setAllCategoriesCollapse,
    searchQuery,
    setSearchQuery,
  } = useLinks();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);
  const categoryScrollRef = useRef(null);

  // Compute count of bookmarks per category
  const counts = useMemo(() => {
    const map = { all: links.length };
    categories.forEach((cat) => {
      map[cat.id] = 0;
    });
    links.forEach((l) => {
      if (map[l.categoryId] !== undefined) {
        map[l.categoryId] += 1;
      }
    });
    return map;
  }, [categories, links]);

  const activeCategory = useMemo(() => {
    if (selectedCategory === 'all') return null;
    return categories.find((c) => c.id === selectedCategory) || null;
  }, [categories, selectedCategory]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  useKeyboardShortcuts({
    onSearchFocus: () => {
      searchInputRef.current?.focus();
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },
    onClearSearch: () => setSearchQuery(''),
  });

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setSelectedTag(null);
    setIsDropdownOpen(false);
  };

  const hasActiveFilters = Boolean(searchQuery || selectedTag || selectedCategory !== 'all');

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedTag(null);
  };

  return (
    <div className="mb-6 sm:mb-8 space-y-4">
      {/* 1. Command Search Bar & Category Dropdown */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Search Input (16px on mobile to prevent browser zoom) */}
        <div className="relative flex-1 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-tier-3 group-focus-within:text-[var(--theme-accent)] transition-colors duration-200">
            <Search className="w-4 h-4" />
          </div>

          <input
            ref={searchInputRef}
            type="search"
            inputMode="search"
            enterKeyHint="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bookmarks, domains, tags, or topics..."
            aria-label="Search bookmarks, domains, tags, or topics"
            className={`w-full min-h-[48px] pl-11 ${
              searchQuery ? 'pr-14 sm:pr-28' : 'pr-4 sm:pr-14'
            } py-3 text-base sm:text-sm rounded-2xl craft-panel text-tier-1 placeholder:text-[var(--theme-text-3)] focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]/30 focus:border-[var(--theme-accent)] transition-all duration-200`}
          />

          <div className="absolute inset-y-0 right-0 pr-2 sm:pr-3 flex items-center gap-1.5">
            {searchQuery ? (
              <>
                <span className="hidden sm:inline-flex text-[11px] font-mono tabular-nums font-medium px-2 py-0.5 rounded-lg bg-[var(--theme-accent-subtle)] text-[var(--theme-accent)]">
                  {filteredLinks.length} found
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] p-1.5 rounded-lg text-tier-3 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] flex items-center justify-center transition-all duration-200 active:scale-[0.98] studio-focus"
                  title="Clear search (Esc)"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>
              </>
            ) : (
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-mono tabular-nums text-tier-3 surface-well rounded-lg">
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Category Dropdown Trigger */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`w-full sm:w-auto min-h-[48px] flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-base sm:text-sm font-medium craft-panel transition-all duration-200 active:scale-[0.98] studio-focus ${
              isDropdownOpen || selectedCategory !== 'all'
                ? 'border-[var(--theme-accent)] text-tier-1 ring-2 ring-[var(--theme-accent)]/20'
                : 'text-tier-2 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)]'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-4 h-4 flex items-center justify-center shrink-0"
                style={{
                  color: selectedCategory !== 'all' ? 'var(--theme-accent)' : 'var(--theme-text-3)',
                }}
              >
                {activeCategory ? (
                  <CategoryIcon name={activeCategory.icon} className="w-4 h-4" />
                ) : (
                  <SlidersHorizontal className="w-4 h-4" />
                )}
              </div>

              <span className="truncate max-w-[200px] sm:max-w-[180px]">
                {activeCategory ? activeCategory.name : 'All Categories'}
              </span>

              <span className="text-[11px] font-mono tabular-nums font-medium px-2 py-0.5 rounded-lg surface-well text-tier-3">
                {activeCategory ? counts[activeCategory.id] || 0 : counts.all}
              </span>
            </div>

            <ChevronDown
              className={`w-4 h-4 text-tier-3 transition-transform duration-200 shrink-0 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
              style={isDropdownOpen ? { color: 'var(--theme-accent)' } : undefined}
            />
          </button>

          {/* Animated Dropdown Menu */}
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-2 w-full sm:w-80 z-50 rounded-2xl craft-panel shadow-elevated dark:shadow-elevated-dark overflow-hidden"
              >
                <div className="p-2 max-h-[min(24rem,60dvh)] overflow-y-auto space-y-1">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory('all')}
                    className={`w-full min-h-[44px] flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-xs sm:text-xs font-medium transition-all duration-200 active:scale-[0.98] studio-focus ${
                      selectedCategory === 'all'
                        ? 'bg-[var(--theme-accent-subtle)] text-[var(--theme-accent)] font-semibold'
                        : 'text-tier-2 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg surface-well flex items-center justify-center shrink-0">
                        <Layers className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate">All Categories</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-mono tabular-nums px-2 py-0.5 rounded-md surface-well text-tier-3">
                        {counts.all}
                      </span>
                      {selectedCategory === 'all' && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>

                  <div className="my-1.5 border-t border-[var(--theme-border)]" />

                  {categories.map((cat) => {
                    const isSelected = selectedCategory === cat.id;
                    const count = counts[cat.id] || 0;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`w-full min-h-[44px] flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 active:scale-[0.98] studio-focus ${
                          isSelected
                            ? 'bg-[var(--theme-accent-subtle)] text-[var(--theme-accent)] font-semibold'
                            : 'text-tier-2 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-7 h-7 rounded-lg surface-well flex items-center justify-center shrink-0">
                            <CategoryIcon name={cat.icon} className="w-3.5 h-3.5" />
                          </div>
                          <span className="truncate text-left">{cat.name}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] font-mono tabular-nums px-2 py-0.5 rounded-md surface-well text-tier-3">
                            {count}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. Neutral Category Pill Rail (smooth horizontal touch scroll) */}
      <div className="relative">
        <div
          ref={categoryScrollRef}
          className="flex items-center gap-2 overflow-x-auto pb-2 pt-0.5 no-scrollbar scroll-smooth scroll-x-smooth"
        >
          <button
            type="button"
            onClick={() => handleSelectCategory('all')}
            className={`min-h-[44px] md:min-h-[36px] px-3.5 py-2 rounded-xl text-xs font-medium shrink-0 transition-all duration-200 active:scale-[0.98] studio-focus flex items-center gap-2 ${
              selectedCategory === 'all'
                ? 'btn-focal'
                : 'craft-panel text-tier-2 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)]'
            }`}
          >
            <span>All</span>
            <span
              className={`text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded-md ${
                selectedCategory === 'all'
                  ? 'bg-white/20 text-white'
                  : 'surface-well text-tier-3'
              }`}
            >
              {counts.all}
            </span>
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = counts[cat.id] || 0;
            const isSpecial = cat.isSpecial || cat.id === 'my-projects';

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`min-h-[44px] md:min-h-[36px] px-3.5 py-2 rounded-xl text-xs font-medium shrink-0 transition-all duration-200 active:scale-[0.98] studio-focus flex items-center gap-2 ${
                  isSelected
                    ? 'btn-focal'
                    : 'craft-panel text-tier-2 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)]'
                }`}
              >
                <CategoryIcon
                  name={cat.icon}
                  className={`w-3.5 h-3.5 ${
                    isSelected
                      ? 'text-white'
                      : isSpecial
                      ? 'text-amber-500'
                      : 'text-tier-3'
                  }`}
                />
                <span className="truncate max-w-[150px]">{cat.name}</span>
                <span
                  className={`text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'surface-well text-tier-3'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Filter Status & Accordion Controls */}
      <div className="flex items-center justify-between gap-3 flex-wrap pt-1 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          {hasActiveFilters ? (
            <>
              <span className="text-[11px] font-medium uppercase tracking-wider text-tier-3">
                Filtered:
              </span>

              {searchQuery && (
                <div className="flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-lg bg-[var(--theme-accent-subtle)] text-[var(--theme-accent)] text-xs font-medium">
                  <span>"{searchQuery}"</span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    title="Clear query"
                    aria-label="Clear search query"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {selectedCategory !== 'all' && activeCategory && (
                <div className="flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-lg bg-[var(--theme-accent-subtle)] text-[var(--theme-accent)] text-xs font-medium">
                  <CategoryIcon name={activeCategory.icon} className="w-3 h-3" />
                  <span>{activeCategory.name}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    title="Show all categories"
                    aria-label="Clear category filter"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {selectedTag && (
                <div className="flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-lg surface-well text-tier-2 text-xs font-mono">
                  <Tag className="w-3 h-3" />
                  <span>#{selectedTag}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedTag(null)}
                    className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded hover:text-[var(--theme-text-1)] transition-colors"
                    title="Remove tag filter"
                    aria-label="Clear tag filter"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[36px] px-2 flex items-center gap-1.5 text-xs text-tier-3 hover:text-[var(--theme-text-1)] underline underline-offset-4 transition-colors duration-200 active:scale-[0.98] studio-focus rounded-lg"
                title="Reset all filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </>
          ) : (
            <span className="text-tier-3 text-xs font-mono tabular-nums">
              {filteredLinks.length} items visible
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          <button
            type="button"
            onClick={() => setAllCategoriesCollapse(false)}
            className="min-h-[40px] sm:min-h-0 px-2.5 py-1.5 rounded-lg text-xs text-tier-3 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] font-medium flex items-center gap-1 transition-all duration-200 active:scale-[0.98] studio-focus"
            title="Expand all categories"
          >
            <ChevronDown className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Expand All</span>
          </button>
          <span className="text-tier-3">/</span>
          <button
            type="button"
            onClick={() => setAllCategoriesCollapse(true)}
            className="min-h-[40px] sm:min-h-0 px-2.5 py-1.5 rounded-lg text-xs text-tier-3 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] font-medium flex items-center gap-1 transition-all duration-200 active:scale-[0.98] studio-focus"
            title="Collapse all categories"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Collapse All</span>
          </button>
        </div>
      </div>
    </div>
  );
}
