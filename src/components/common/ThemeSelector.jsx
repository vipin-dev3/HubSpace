import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check, ChevronDown } from 'lucide-react';
import { useTheme } from '../../hooks/useContexts';

export default function ThemeSelector({ align = 'right', showLabel = true }) {
  const { theme, setTheme, activeThemeMeta, availableThemes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative shrink-0" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="min-h-[44px] md:min-h-[36px] min-w-[44px] md:min-w-0 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium surface-well text-tier-2 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)] transition-all duration-200 active:scale-[0.98] studio-focus"
        title={`Current theme: ${activeThemeMeta.name} (${activeThemeMeta.tag})`}
        aria-label="Select color theme"
      >
        <div className="flex items-center -space-x-1 shrink-0">
          <span
            className="w-2.5 h-2.5 rounded-full border border-black/20 dark:border-white/20"
            style={{ backgroundColor: activeThemeMeta.colors.bg }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full border border-black/20 dark:border-white/20 ring-1 ring-white/10"
            style={{ backgroundColor: activeThemeMeta.colors.accent }}
          />
        </div>

        {showLabel && (
          <span className="hidden sm:inline font-medium tracking-tight">
            {activeThemeMeta.name}
          </span>
        )}

        <ChevronDown
          className={`w-3.5 h-3.5 text-tier-3 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute ${
              align === 'right' ? 'right-0' : 'left-0'
            } mt-2 w-[min(calc(100vw-2rem),18rem)] z-50 rounded-2xl craft-panel shadow-elevated dark:shadow-elevated-dark overflow-hidden`}
          >
            <div className="px-4 py-3 border-b border-[var(--theme-border)] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[-0.02em] text-tier-1">
                <Palette className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} />
                <span>Theme Aesthetics</span>
              </div>
              <span className="text-[11px] font-mono tabular-nums text-tier-3">
                {availableThemes.length} presets
              </span>
            </div>

            <div className="p-2 max-h-[min(20rem,65dvh)] overflow-y-auto space-y-1">
              {availableThemes.map((item) => {
                const isSelected = item.id === theme;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTheme(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full min-h-[44px] flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-xs transition-all duration-200 active:scale-[0.98] studio-focus text-left ${
                      isSelected
                        ? 'bg-[var(--theme-surface-well)] font-semibold text-tier-1'
                        : 'text-tier-2 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center p-1.5 border border-[var(--theme-border)] shrink-0"
                        style={{ backgroundColor: item.colors.bg }}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full ring-1 ring-white/20"
                          style={{ backgroundColor: item.colors.accent }}
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-xs font-semibold">{item.name}</span>
                          <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded surface-well text-tier-3 shrink-0">
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-tier-3 truncate mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    {isSelected && (
                      <div
                        className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                        style={{
                          backgroundColor: 'var(--theme-accent-subtle)',
                          color: 'var(--theme-accent)',
                        }}
                      >
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
