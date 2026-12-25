import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  Upload,
  RotateCcw,
  FileJson,
  AlertTriangle,
} from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';

export default function ImportExportModal() {
  const {
    modalState,
    setModalState,
    exportBookmarks,
    importBookmarks,
    resetToDefaultData,
    links,
    categories,
  } = useLinks();

  const isOpen = modalState.importExportOpen;
  const [activeTab, setActiveTab] = useState('backup');
  const [importMode, setImportMode] = useState('merge');
  const [jsonText, setJsonText] = useState('');
  const [fileError, setFileError] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleClose = () => {
    setModalState((prev) => ({ ...prev, importExportOpen: false }));
    setJsonText('');
    setFileError('');
    setShowResetConfirm(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith('.json')) {
      setFileError('Please select a valid .json file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target.result;
        JSON.parse(content);
        setJsonText(content);
        setFileError('');
      } catch (err) {
        setFileError('Invalid JSON structure: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  const handleExecuteImport = () => {
    if (!jsonText.trim()) {
      setFileError('Please paste JSON data or select a file first.');
      return;
    }

    const success = importBookmarks(jsonText, importMode);
    if (success) {
      handleClose();
    }
  };

  const handleExecuteReset = () => {
    resetToDefaultData();
    handleClose();
  };

  const tabButtonClass = (isActive) =>
    `flex-1 py-2 text-xs font-medium rounded-lg transition-all duration-200 active:scale-[0.98] studio-focus flex items-center justify-center gap-1.5 ${
      isActive
        ? 'bg-[var(--theme-card)] text-tier-1 shadow-fine border border-[var(--theme-border)] font-semibold'
        : 'text-tier-3 hover:text-[var(--theme-text-1)] border border-transparent'
    }`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg rounded-2xl craft-card hairline-sheen shadow-elevated dark:shadow-elevated-dark p-6 sm:p-8 z-10 my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[var(--theme-border)] mb-6">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl surface-well flex items-center justify-center text-tier-2">
                <FileJson className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-tier-1 tracking-[-0.03em]">
                  Directory Data & Sync
                </h3>
                <p className="text-[11px] font-mono text-tier-3 mt-0.5">
                  Export, import, or synchronize bookmarks
                </p>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded-xl text-tier-3 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] transition-all duration-200 active:scale-[0.98] studio-focus"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center p-1 rounded-xl surface-well gap-1 mb-6">
            <button onClick={() => setActiveTab('backup')} className={tabButtonClass(activeTab === 'backup')}>
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <button onClick={() => setActiveTab('restore')} className={tabButtonClass(activeTab === 'restore')}>
              <Upload className="w-3.5 h-3.5" />
              <span>Import</span>
            </button>

            <button onClick={() => setActiveTab('reset')} className={tabButtonClass(activeTab === 'reset')}>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Export Tab */}
          {activeTab === 'backup' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl surface-well">
                <h4 className="text-xs font-semibold tracking-[-0.02em] text-tier-1 mb-1">
                  Download Bookmark Archive
                </h4>
                <p className="text-xs text-tier-2 leading-relaxed">
                  Export includes all <span className="font-mono tabular-nums">{links.length}</span> bookmarks across{' '}
                  <span className="font-mono tabular-nums">{categories.length}</span> categories formatted in JSON.
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-tier-3 px-1">
                <span>Items: {links.length}</span>
                <span>Clusters: {categories.length}</span>
                <span>Format: .json</span>
              </div>

              <button
                onClick={exportBookmarks}
                className="btn-focal w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] studio-focus"
              >
                <Download className="w-4 h-4" />
                <span>Download JSON Archive</span>
              </button>
            </div>
          )}

          {/* Import Tab */}
          {activeTab === 'restore' && (
            <div className="space-y-4">
              <div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".json,application/json"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-5 border border-dashed border-[var(--theme-border)] hover:border-[var(--theme-accent)] rounded-xl text-center flex flex-col items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.98] studio-focus cursor-pointer surface-well"
                >
                  <Upload className="w-5 h-5 text-tier-3" />
                  <span className="text-xs font-medium text-tier-1">
                    Select a .JSON archive file
                  </span>
                  <span className="text-[11px] text-tier-3 font-mono">or paste raw JSON below</span>
                </button>
              </div>

              <div>
                <textarea
                  value={jsonText}
                  onChange={(e) => {
                    setJsonText(e.target.value);
                    if (fileError) setFileError('');
                  }}
                  rows={3}
                  placeholder='{"categories": [...], "links": [...]}'
                  className="w-full px-3.5 py-2.5 rounded-xl font-mono text-xs surface-input placeholder:text-[var(--theme-text-3)] resize-none"
                />
                {fileError && <p className="text-xs text-rose-500 mt-1.5">{fileError}</p>}
              </div>

              <div className="p-4 rounded-xl surface-well space-y-2">
                <span className="text-[10px] font-medium uppercase tracking-wider text-tier-3 block">
                  Collision Strategy
                </span>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-tier-2">
                    <input
                      type="radio"
                      name="importMode"
                      value="merge"
                      checked={importMode === 'merge'}
                      onChange={() => setImportMode('merge')}
                      className="accent-[var(--theme-accent)]"
                    />
                    <span>Merge (combine)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-xs text-tier-2">
                    <input
                      type="radio"
                      name="importMode"
                      value="replace"
                      checked={importMode === 'replace'}
                      onChange={() => setImportMode('replace')}
                      className="accent-[var(--theme-accent)]"
                    />
                    <span>Replace all</span>
                  </label>
                </div>
              </div>

              <button
                onClick={handleExecuteImport}
                disabled={!jsonText.trim()}
                className={`w-full py-2.5 rounded-xl font-medium text-xs transition-all duration-200 active:scale-[0.98] studio-focus flex items-center justify-center gap-2 ${
                  jsonText.trim()
                    ? 'btn-focal'
                    : 'surface-well text-tier-3 cursor-not-allowed'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Apply Archive</span>
              </button>
            </div>
          )}

          {/* Reset Tab */}
          {activeTab === 'reset' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold tracking-[-0.02em] text-tier-1">
                      Factory Reset
                    </h4>
                    <p className="text-xs mt-1 leading-relaxed text-tier-2">
                      This resets HubSpace back to the default curated nodes. Any custom bookmarks created locally will be cleared.
                    </p>
                  </div>
                </div>
              </div>

              {!showResetConfirm ? (
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="w-full py-2.5 rounded-xl font-medium text-xs text-rose-500 bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/20 transition-all duration-200 active:scale-[0.98] studio-focus flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Factory Defaults</span>
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-medium text-tier-2 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] transition-all duration-200 active:scale-[0.98] studio-focus"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleExecuteReset}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 transition-all duration-200 active:scale-[0.98] studio-focus shadow-sm"
                  >
                    Confirm Reset
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
