import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Mail, Lock, Eye, EyeOff, Loader2, AlertCircle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { AuthBrandPanel } from '../components/auth/AuthBrandPanel.jsx';
import { OAuthButtons } from '../components/auth/OAuthButtons.jsx';
import { BrandLogo } from '../components/common/BrandLogo.jsx';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please verify your email and password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-bg text-ink-primary grid lg:grid-cols-12 relative overflow-hidden">
      {/* ─── Left Form Column (7 cols) ────────────────────────────────────────── */}
      <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 lg:p-14 z-10">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <BrandLogo variant="horizontal" sizeClass="h-8 w-auto" />
          </Link>
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink-primary transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to home
          </Link>
        </div>

        {/* Center Form Container */}
        <div className="max-w-md w-full mx-auto my-10 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight font-heading">
              Welcome back
            </h1>
            <p className="text-xs sm:text-sm text-ink-muted mt-1.5">
              Sign in to manage and simulate your startup runway scenarios.
            </p>
          </div>

          {/* Social OAuth Buttons */}
          <OAuthButtons />

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-surface-border w-full" />
            <span className="bg-surface-bg px-3 text-[11px] font-mono text-ink-muted uppercase tracking-wider relative">
              Or with email
            </span>
          </div>

          {/* Error Alert with shake animation */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: [-8, 8, -6, 6, -3, 3, 0],
                  transition: { duration: 0.35 },
                }}
                exit={{ opacity: 0, y: -4 }}
                className="bg-status-danger/10 border border-status-danger/40 p-3 rounded-xl flex items-start gap-2.5 text-xs text-status-danger"
                role="alert"
              >
                <AlertCircle className="w-4 h-4 text-status-danger shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wider mb-1.5 font-mono">
                Work Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-ink-muted" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@startup.com"
                  className="w-full bg-surface-raised border border-surface-border focus:border-accent-lime/40 focus:ring-2 focus:ring-accent-lime/20 rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink-primary transition-all outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-ink-muted uppercase tracking-wider font-mono">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-accent-lime hover:text-accent-lime transition-colors font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-ink-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-surface-raised border border-surface-border focus:border-accent-lime/40 focus:ring-2 focus:ring-accent-lime/20 rounded-xl pl-10 pr-10 py-2.5 text-sm text-ink-primary transition-all outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-ink-muted hover:text-ink-muted p-1 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 text-ink-muted cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded bg-surface-raised border-surface-border accent-accent-lime cursor-pointer"
                />
                <span>Remember me on this browser</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-accent-lime hover:opacity-90 text-accent-ink disabled:opacity-50 disabled:cursor-not-allowed font-semibold rounded-xl transition-all flex items-center justify-center gap-2 text-sm active:scale-98 cursor-pointer mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying credentials...</span>
                </>
              ) : (
                'Sign In to Dashboard'
              )}
            </button>
          </form>

          {/* Switch to Signup */}
          <div className="text-center text-xs text-ink-muted pt-2">
            Don't have an account yet?{' '}
            <Link
              to="/signup"
              className="text-accent-lime hover:text-accent-lime font-semibold transition-colors"
            >
              Create account for free
            </Link>
          </div>
        </div>

        {/* Bottom Trust Line */}
        <div className="flex items-center justify-center gap-2 text-[11px] text-ink-muted pt-4">
          <ShieldCheck className="w-3.5 h-3.5 text-accent-lime" />
          <span>Your data stays private · No credit card required</span>
        </div>
      </div>

      {/* ─── Right Brand Column (5 cols) ───────────────────────────────────────── */}
      <div className="lg:col-span-5 h-full">
        <AuthBrandPanel
          headline="Turn financial uncertainty into absolute runway clarity."
          subline="Burnly's mathematical engine models compounding revenue, fixed ops, and start-month headcount to eliminate spreadsheet surprises."
        />
      </div>
    </div>
  );
};
