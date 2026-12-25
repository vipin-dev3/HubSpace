import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  User,
  KeyRound,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../hooks/useContexts';
import ThemeSelector from '../common/ThemeSelector';
import BrandLogo from '../common/BrandLogo';

export default function LoginPage() {
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!username.trim()) {
      setErrorMessage('Please enter your username');
      return;
    }

    if (!password) {
      setErrorMessage('Please enter your password');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const result = login(username, password, rememberMe);
      setIsLoading(false);
      if (!result.success) {
        setErrorMessage(result.error);
      }
    }, 200);
  };

  return (
    <div className="min-h-[100dvh] relative flex flex-col theme-canvas overflow-x-clip">
      {/* Subtle Studio Backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid-pattern opacity-40 dark:opacity-50" />
      <div className="ambient-light-cone" />

      {/* Top Navigation (normal flow prevents header overlap on compact viewports) */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 safe-top-bar flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <BrandLogo className="w-8 h-8 rounded-xl" />
          <span className="text-fluid-brand font-semibold tracking-[-0.03em] text-tier-1">
            HubSpace
          </span>
        </div>

        <ThemeSelector align="right" showLabel={true} />
      </header>

      {/* Login Card Wrapper */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm sm:max-w-md"
        >
          <div className="rounded-2xl craft-card p-6 sm:p-8 hairline-sheen shadow-elevated dark:shadow-elevated-dark">
            {/* Card Header */}
            <div className="text-center mb-6 sm:mb-8">
              <div className="inline-flex p-3.5 rounded-2xl surface-well mb-4">
                <Lock className="w-5 h-5" style={{ color: 'var(--theme-accent)' }} />
              </div>
              <h1 className="text-fluid-heading font-semibold tracking-[-0.03em] text-tier-1">
                Private Atlas Vault
              </h1>
              <p className="text-xs sm:text-sm text-tier-2 mt-1.5">
                Enter credentials to unlock your curated directory
              </p>
            </div>

            {/* Error Banner */}
            <AnimatePresence>
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  className="mb-4 overflow-hidden"
                >
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="leading-snug">{errorMessage}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="login-username"
                  className="block text-[11px] font-medium uppercase tracking-wider text-tier-3 mb-1.5"
                >
                  Username
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-tier-3">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    id="login-username"
                    type="text"
                    inputMode="text"
                    autoCapitalize="none"
                    autoCorrect="off"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    autoComplete="username"
                    autoFocus
                    className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-base sm:text-sm rounded-xl surface-input placeholder:text-[var(--theme-text-3)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-[11px] font-medium uppercase tracking-wider text-tier-3 mb-1.5"
                >
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-tier-3">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    className="w-full min-h-[44px] pl-10 pr-12 py-2.5 text-base sm:text-sm rounded-xl surface-input placeholder:text-[var(--theme-text-3)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 min-w-[44px] min-h-[44px] flex items-center justify-center text-tier-3 hover:text-[var(--theme-text-1)] transition-colors duration-200 studio-focus rounded-r-xl"
                    title={showPassword ? 'Hide password' : 'Show password'}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center pt-1">
                <label className="min-h-[44px] flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-5 h-5 sm:w-4 sm:h-4 rounded border-[var(--theme-border)] surface-input accent-[var(--theme-accent)]"
                  />
                  <span className="text-xs sm:text-sm text-tier-2">
                    Stay authenticated on this client
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-focal w-full min-h-[48px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-sm disabled:opacity-60 disabled:pointer-events-none active:scale-[0.98] studio-focus"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Unlock Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Footer Note */}
            <div className="mt-6 pt-5 border-t border-[var(--theme-border)] flex items-center justify-center gap-2 text-[11px] font-mono text-tier-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Client-Side Session Gate • Local Storage</span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Page Footer */}
      <footer className="relative z-10 py-4 px-4 safe-bottom-dock text-center text-[11px] font-mono text-tier-3 shrink-0">
        <span>HubSpace Directory • Secure Client Node</span>
      </footer>
    </div>
  );
}
