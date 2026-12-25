import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useLinks } from '../../hooks/useContexts';

export default function ToastContainer() {
  const { toasts, removeToast } = useLinks();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex items-center justify-between p-4 rounded-2xl craft-panel shadow-elevated dark:shadow-elevated-dark"
            >
              <div className="flex items-center gap-3 min-w-0 pr-2">
                {isSuccess && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                {isError && <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                {!isSuccess && !isError && (
                  <Info className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-accent)' }} />
                )}
                <p className="text-xs font-medium leading-tight truncate text-tier-1">
                  {toast.message}
                </p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="p-1.5 rounded-lg hover:bg-[var(--theme-surface-well)] text-tier-3 hover:text-[var(--theme-text-1)] transition-all duration-200 active:scale-[0.98] studio-focus shrink-0"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
