import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo.jsx';

export const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface-bg flex flex-col">
      <div className="px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <BrandLogo variant="horizontal" sizeClass="h-8 w-auto" />
        </Link>
        <Link to="/login" className="flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink-primary transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to login
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-accent-lime/10 border border-accent-lime/40 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-accent-lime" />
            </div>
            <h1 className="text-2xl font-bold text-ink-primary">Forgot your password?</h1>
            <p className="text-ink-muted mt-2 text-sm max-w-sm mx-auto">
              Password reset via email is not yet implemented in this version.
              Please contact support or create a new account.
            </p>
          </div>

          <div className="bg-surface-panel border border-surface-border rounded-2xl p-8 space-y-4 text-center">
            <p className="text-xs text-ink-muted">
              This feature requires email infrastructure (SMTP/SendGrid) which is not configured in the current deployment.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center w-full py-2.5 bg-accent-lime hover:opacity-90 text-accent-ink font-semibold rounded-xl transition-colors text-sm"
            >
              Create a new account
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center w-full py-2.5 bg-surface-raised hover:bg-[#222E42] border border-surface-border text-ink-muted font-medium rounded-xl transition-colors text-sm"
            >
              Back to sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
