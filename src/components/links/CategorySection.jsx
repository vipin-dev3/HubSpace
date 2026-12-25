import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus } from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';
import CategoryIcon from '../common/CategoryIcon';
import LinkCardDetailed from './LinkCardDetailed';
import LinkCardCompact from './LinkCardCompact';
import LinkRowList from './LinkRowList';

export default function CategorySection({ category, links }) {
  const { viewMode, collapsedCategories, toggleCategoryCollapse, setModalState } = useLinks();

  const isCollapsed = Boolean(collapsedCategories[category.id]);
  const isSpecial = Boolean(category.isSpecial || category.id === 'my-projects');

  const handleAddLinkToCategory = (e) => {
    e.stopPropagation();
    setModalState((prev) => ({
      ...prev,
      addEditOpen: true,
      editingLink: null,
      preselectedCategory: category.id,
    }));
  };

  return (
    <section className="group/section">
      {/* Category Header */}
      <div
        onClick={() => toggleCategoryCollapse(category.id)}
        className="flex items-center justify-between gap-3 p-4 sm:p-6 rounded-2xl craft-panel hover:border-[var(--theme-border-hover)] cursor-pointer select-none transition-all duration-200 mb-4"
      >
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          {/* Neutral Studio Emblem */}
          <div className="w-10 h-10 rounded-xl surface-well flex items-center justify-center shrink-0 text-tier-2">
            <CategoryIcon
              name={category.icon}
              className={`w-4 h-4 ${isSpecial ? 'text-amber-500' : ''}`}
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <h2 className="text-fluid-heading font-semibold text-tier-1 truncate tracking-[-0.03em]">
                {category.name}
              </h2>
              <span className="text-[11px] font-mono tabular-nums font-medium px-2 py-0.5 rounded-lg surface-well text-tier-3 shrink-0">
                {links.length}
              </span>
            </div>
            {category.description && (
              <p className="text-xs text-tier-2 truncate hidden sm:block mt-0.5">
                {category.description}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handleAddLinkToCategory}
            className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-0 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium text-tier-2 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] border border-transparent hover:border-[var(--theme-border)] transition-all duration-200 active:scale-[0.98] studio-focus"
            title={`Add link to ${category.name}`}
            aria-label={`Add link to ${category.name}`}
          >
            <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            <span className="hidden sm:inline">Add</span>
          </button>

          <div
            className={`min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 p-1.5 flex items-center justify-center rounded-lg text-tier-3 transition-transform duration-200 ${
              isCollapsed ? '-rotate-90' : 'rotate-0'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Accordion Content */}
      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            {links.length === 0 ? (
              <div className="p-6 sm:p-8 rounded-2xl border border-dashed border-[var(--theme-border)] text-center surface-well">
                <p className="text-xs sm:text-sm text-tier-2 mb-3">
                  No bookmarks matching your filters in this category.
                </p>
                <button
                  type="button"
                  onClick={handleAddLinkToCategory}
                  className="min-h-[44px] px-4 py-2 text-xs font-medium inline-flex items-center gap-1.5 hover:underline transition-all duration-200 active:scale-[0.98] studio-focus rounded-xl"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add a link here</span>
                </button>
              </div>
            ) : viewMode === 'detailed' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {links.map((link) => (
                  <LinkCardDetailed key={link.id} link={link} />
                ))}
              </div>
            ) : viewMode === 'compact' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {links.map((link) => (
                  <LinkCardCompact key={link.id} link={link} />
                ))}
              </div>
            ) : (
              <div className="space-y-2.5 sm:space-y-2">
                {links.map((link) => (
                  <LinkRowList key={link.id} link={link} category={category} />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
