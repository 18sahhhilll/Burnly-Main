import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertTriangle, ShieldCheck, Scale } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo.jsx';

// Starter draft, not legal advice. Fill in the constants and get it reviewed.
const OPERATOR = '[Your name or company]';
const CONTACT = '[your support email]';
const UPDATED = '[date you publish]';

const SECTIONS = [
  {
    id: 'advice',
    title: 'Not financial advice',
    body: [
      'Burnly is a planning tool. It is not a financial, investment, legal or tax adviser, and nothing in it is a recommendation to invest, borrow, raise or spend money.',
      'Talk to a qualified professional before making an important decision.',
    ],
  },
  {
    id: 'numbers',
    title: 'About the projections',
    body: [
      'Projections are calculated from what you enter and from fixed assumptions. Wrong or outdated inputs give wrong results.',
      'Runway, break-even, risk scores and funding needs are estimates. Actual results can be very different.',
    ],
  },
  {
    id: 'ai',
    title: 'AI-generated content',
    body: [
      'Reports and suggestions are written with Google Gemini. They can be wrong, incomplete or out of date, including market sizes, competitor details and cited sources.',
      'A “Sourced” label means a web source was linked to the claim. It does not mean we have verified it. Check the source yourself.',
    ],
  },
  {
    id: 'use',
    title: 'Your account and use',
    body: [
      'You must be 18 or older. Keep your password private, and only enter information you have the right to share.',
      'Do not misuse the service, try to get into other accounts, or get around usage limits.',
    ],
  },
  {
    id: 'privacy',
    title: 'Your data and privacy',
    body: [
      'We store your account details, startup profile, scenarios and reports. We use a cookie to keep you signed in.',
      'To generate AI content, we send your business details to Google. We do not send your email or password. Google handles that data under its own terms.',
      `You can delete your account, which removes your ventures, scenarios and reports. For access, correction or complaints, email ${CONTACT}.`,
    ],
  },
  {
    id: 'liability',
    title: 'Limits of our responsibility',
    body: [
      'Burnly is provided “as is”, without a promise that it will be accurate or always available.',
      'To the extent the law allows, we are not responsible for losses that result from decisions based on Burnly. Rights that the law does not let us limit are not affected.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes and governing law',
    body: [
      'We may update these terms and will change the date at the top. We will tell you about important changes.',
      'Indian law applies, and the courts in Pune, Maharashtra have jurisdiction, subject to your legal rights.',
    ],
  },
];

export const TermsPage = () => {
  return (
    <div className="min-h-screen bg-surface-bg text-ink-primary overflow-x-hidden">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-surface-panel border-b border-surface-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center">
            <BrandLogo variant="horizontal" sizeClass="h-8 w-auto" />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to home
            </Link>
            <Link
              to="/login"
              className="px-3.5 py-1.5 rounded-lg bg-accent-lime hover:opacity-90 text-xs font-semibold text-accent-ink transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {/* Title Block */}
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-raised border border-surface-border text-[11px] font-medium text-accent-lime">
              <Scale className="w-3.5 h-3.5" />
              Legal &amp; Disclosure
            </div>
            <h1 className="text-2xl sm:text-4xl font-semibold text-ink-primary tracking-tight">
              Terms, disclaimer and privacy
            </h1>
            <p className="text-xs sm:text-sm text-ink-muted font-mono">
              Operated by <span className="text-ink-primary">{OPERATOR}</span> · Last updated{' '}
              <span className="text-ink-primary">{UPDATED}</span>
            </p>
          </div>

          {/* Mandatory Callout */}
          <div className="p-4 rounded-xl bg-status-warning/10 border border-status-warning/40 border-l-4 border-l-status-warning flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-status-warning shrink-0 mt-0.5" />
            <p className="text-sm text-ink-primary leading-relaxed">
              Do not rely on Burnly alone for money decisions. Its projections and AI suggestions can be wrong. Check them and get professional advice.
            </p>
          </div>

          {/* Section Anchor Navigation */}
          <nav
            aria-label="Sections"
            className="bg-surface-panel rounded-xl p-4 border border-surface-border flex flex-wrap gap-2"
          >
            {SECTIONS.map((s, idx) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-3 py-1.5 rounded-lg bg-surface-raised hover:border-accent-lime border border-surface-border text-xs font-medium text-ink-primary hover:text-accent-lime transition-colors"
              >
                <span className="font-mono text-accent-lime mr-1.5">{idx + 1}.</span>
                {s.title}
              </a>
            ))}
          </nav>

          {/* Sections */}
          <div className="space-y-4">
            {SECTIONS.map((s, idx) => (
              <section
                key={s.id}
                id={s.id}
                className="scroll-mt-20 bg-surface-panel rounded-xl p-4 sm:p-5 border border-surface-border space-y-3"
              >
                <h2 className="text-base sm:text-lg font-semibold text-ink-primary flex items-center gap-2.5">
                  <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-accent-lime text-accent-ink font-semibold">
                    0{idx + 1}
                  </span>
                  {s.title}
                </h2>
                <div className="space-y-2.5 text-sm text-ink-muted leading-relaxed">
                  {s.body.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Bottom Trust Strip */}
          <div className="pt-4 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent-lime" />
              <span>Questions about privacy or account deletion? Contact {CONTACT}</span>
            </div>
            <Link to="/" className="text-accent-lime hover:opacity-80 font-medium">
              Return to Burnly
            </Link>
          </div>
        </motion.article>
      </main>
    </div>
  );
};

export default TermsPage;
