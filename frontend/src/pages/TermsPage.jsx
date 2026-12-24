import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, ArrowLeft, AlertTriangle, ShieldCheck, Scale } from 'lucide-react';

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
    <div className="min-h-screen bg-[#080C14] text-[#E8EAF0] relative overflow-x-hidden">
      {/* Subtle background grid & top glow */}
      <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#080C14]/85 backdrop-blur-md border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-md shadow-blue-900/30 group-hover:scale-105 transition-transform">
              <Flame className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-base tracking-tight font-heading">Burnly</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to home
            </Link>
            <Link
              to="/login"
              className="px-3.5 py-1.5 rounded-lg bg-[#151D2A] hover:bg-[#1E293B] border border-[#222E42] text-xs font-semibold text-white transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-8"
        >
          {/* Title Block */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-[11px] font-mono text-blue-300">
              <Scale className="w-3.5 h-3.5" />
              Legal &amp; Disclosure
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
              Terms, disclaimer and privacy
            </h1>
            <p className="text-sm text-gray-400 font-mono">
              Operated by <span className="text-gray-200">{OPERATOR}</span> · Last updated{' '}
              <span className="text-gray-200">{UPDATED}</span>
            </p>
          </div>

          {/* Mandatory Callout */}
          <div className="p-4 sm:p-5 rounded-xl bg-amber-950/35 border border-amber-700/50 border-l-4 border-l-amber-400 flex items-start gap-3 shadow-lg">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-100/90 leading-relaxed">
              Do not rely on Burnly alone for money decisions. Its projections and AI suggestions can be wrong. Check them and get professional advice.
            </p>
          </div>

          {/* Section Anchor Navigation */}
          <nav
            aria-label="Sections"
            className="glass-panel rounded-xl p-4 border border-white/10 flex flex-wrap gap-2"
          >
            {SECTIONS.map((s, idx) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-3 py-1.5 rounded-lg bg-[#0E1420] hover:bg-blue-950/60 border border-[#222E42] hover:border-blue-700/60 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span className="font-mono text-gray-500 mr-1.5">{idx + 1}.</span>
                {s.title}
              </a>
            ))}
          </nav>

          {/* Sections */}
          <div className="space-y-6">
            {SECTIONS.map((s, idx) => (
              <section
                key={s.id}
                id={s.id}
                className="scroll-mt-24 glass-panel rounded-2xl p-6 sm:p-7 border border-white/10 space-y-3"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white font-heading flex items-center gap-2.5">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-950/80 border border-blue-800/60 text-blue-400">
                    0{idx + 1}
                  </span>
                  {s.title}
                </h2>
                <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
                  {s.body.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Bottom Trust Strip */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Questions about privacy or account deletion? Contact {CONTACT}</span>
            </div>
            <Link to="/" className="text-blue-400 hover:text-blue-300 font-medium">
              Return to Burnly
            </Link>
          </div>
        </motion.article>
      </main>
    </div>
  );
};

export default TermsPage;
