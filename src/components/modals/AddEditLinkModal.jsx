import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, Plus } from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';
import { formatUrl, isValidUrl, extractDomain } from '../../utils/urlHelper';
import FaviconImage from '../common/FaviconImage';

function AddEditLinkForm({
  editingLink,
  preselectedCategory,
  categories,
  addLink,
  updateLink,
  onClose,
}) {
  const isEditing = Boolean(editingLink);

  const [title, setTitle] = useState(() => editingLink?.title || '');
  const [url, setUrl] = useState(() => editingLink?.url || '');
  const [description, setDescription] = useState(() => editingLink?.description || '');
  const [categoryId, setCategoryId] = useState(
    () => editingLink?.categoryId || preselectedCategory || categories[0]?.id || 'ai-tools'
  );
  const [tags, setTags] = useState(() => editingLink?.tags || []);
  const [newTagInput, setNewTagInput] = useState('');
  const [urlError, setUrlError] = useState('');

  const handleClose = onClose;

  const handleAddTag = () => {
    const trimmed = newTagInput.trim().replace(/^#/, '');
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setNewTagInput('');
    }
  };

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!url.trim()) {
      setUrlError('URL is required');
      return;
    }

    const formattedUrl = formatUrl(url);
    if (!isValidUrl(formattedUrl)) {
      setUrlError('Please enter a valid website address');
      return;
    }

    const linkTitle = title.trim() || extractDomain(formattedUrl);

    if (isEditing) {
      updateLink(editingLink.id, {
        title: linkTitle,
        url: formattedUrl,
        description: description.trim(),
        categoryId,
        tags,
      });
    } else {
      addLink({
        title: linkTitle,
        url: formattedUrl,
        description: description.trim(),
        categoryId,
        tags,
      });
    }

    handleClose();
  };

  const previewDomain = url ? extractDomain(url) : '';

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
                {url ? (
                  <FaviconImage url={url} title={title} className="w-5 h-5" />
                ) : (
                  <Globe className="w-4 h-4" />
                )}
              </div>
              <div>
                <h3 className="text-base font-semibold text-tier-1 tracking-[-0.03em]">
                  {isEditing ? 'Edit Bookmark Node' : 'New Bookmark Node'}
                </h3>
                <p className="text-[11px] font-mono text-tier-3 mt-0.5">
                  {previewDomain ? previewDomain : 'Save web resource to client directory'}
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

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* URL Input */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-tier-3 mb-1.5">
                Resource URL <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (urlError) setUrlError('');
                }}
                placeholder="https://example.com"
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm surface-input placeholder:text-[var(--theme-text-3)] ${
                  urlError ? 'border-rose-500 ring-2 ring-rose-500/20' : ''
                }`}
                autoFocus={!isEditing}
              />
              {urlError && <p className="text-xs text-rose-500 mt-1.5">{urlError}</p>}
            </div>

            {/* Title Input */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-tier-3 mb-1.5">
                Title / Name
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Next.js Documentation"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm surface-input placeholder:text-[var(--theme-text-3)]"
              />
            </div>

            {/* Category Dropdown */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-tier-3 mb-1.5">
                Knowledge Cluster
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm surface-input"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id} style={{ backgroundColor: 'var(--theme-card)' }}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-tier-3 mb-1.5">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                placeholder="Brief summary of why this resource is useful..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm surface-input placeholder:text-[var(--theme-text-3)] resize-none"
              />
            </div>

            {/* Tags Input */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-tier-3 mb-1.5">
                Tags
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  placeholder="Type tag and press Enter"
                  className="flex-1 px-3.5 py-2 rounded-xl text-xs surface-input placeholder:text-[var(--theme-text-3)]"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-3.5 py-2 rounded-xl surface-well text-xs font-medium text-tier-2 hover:text-[var(--theme-text-1)] hover:border-[var(--theme-border-hover)] transition-all duration-200 active:scale-[0.98] studio-focus"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {tags.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg surface-well text-tier-2 text-[11px] font-mono"
                    >
                      #{tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-rose-500 ml-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--theme-border)] mt-6">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-tier-2 hover:text-[var(--theme-text-1)] hover:bg-[var(--theme-surface-well)] transition-all duration-200 active:scale-[0.98] studio-focus"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-focal px-5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-[0.98] studio-focus"
              >
                {isEditing ? 'Save Changes' : 'Create Bookmark'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default function AddEditLinkModal() {
  const { modalState, setModalState, categories, addLink, updateLink } = useLinks();
  const isOpen = modalState.addEditOpen;

  if (!isOpen) return null;

  const handleClose = () => {
    setModalState((prev) => ({ ...prev, addEditOpen: false, editingLink: null }));
  };

  const formKey = `${modalState.editingLink?.id || 'new'}-${modalState.preselectedCategory || 'default'}`;

  return (
    <AddEditLinkForm
      key={formKey}
      editingLink={modalState.editingLink}
      preselectedCategory={modalState.preselectedCategory}
      categories={categories}
      addLink={addLink}
      updateLink={updateLink}
      onClose={handleClose}
    />
  );
}
