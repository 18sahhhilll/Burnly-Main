import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Clock,
  Layers,
  Globe,
  Users2,
  Sparkles,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SpotlightCard = ({ children, className = '' }) => {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative glass-panel rounded-2xl p-6 overflow-hidden border border-surface-border group ${className}`}
    >
      {/* Spotlight follower */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(500px circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.12), transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export const BentoFeatures = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {/* Card 1: 2-col large - Deterministic 36-Month Engine */}
      <SpotlightCard className="md:col-span-2 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-xl bg-accent-lime/10 border border-accent-lime/40 flex items-center justify-center text-accent-lime">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-accent-lime font-bold">
              Deterministic Math Engine
            </span>
            <h3 className="text-xl font-bold text-ink-primary tracking-tight mt-1">
              36-Month Dynamic Cash Projections
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed mt-2 max-w-xl">
              Model starting cash, base payroll, marketing, cloud infra, and multi-hire future timelines. See your ending cash balance and net burn recalculate instantly without spreadsheet errors.
            </p>
          </div>
        </div>

        {/* Visual Mini Grid */}
        <div className="mt-6 p-4 rounded-xl bg-surface-bg border border-surface-border space-y-2">
          <div className="flex items-center justify-between text-xs text-ink-muted border-b border-surface-border pb-2">
            <span className="font-mono">HIRING TIMELINE INTEGRATION</span>
            <span className="text-accent-lime text-[11px] font-mono">Live Sync</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs font-mono">
            <div className="p-2 rounded bg-surface-panel text-ink-muted">
              <span className="text-ink-muted block text-[10px]">M3 HIRE</span>
              Sr. Backend Eng (₹1.2L)
            </div>
            <div className="p-2 rounded bg-surface-panel text-ink-muted">
              <span className="text-ink-muted block text-[10px]">M6 HIRE</span>
              Growth Lead (₹90k)
            </div>
            <div className="p-2 rounded bg-surface-panel text-ink-muted">
              <span className="text-ink-muted block text-[10px]">M9 HIRE</span>
              2x Frontend Eng (₹1.0L)
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Card 2: 1-col - Runway Tracker */}
      <SpotlightCard className="flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-xl bg-accent-lime/10 border border-accent-lime/40 flex items-center justify-center text-accent-lime">
            <Clock className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-accent-lime font-bold">
            Cash Zero Point
          </span>
          <h3 className="text-xl font-bold text-ink-primary tracking-tight">
            Exact Runway Tracking
          </h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Never be blindsided. Burnly automatically tags the exact month your cash hits zero and alerts you when your runway dips below 12 months.
          </p>
        </div>

        <div className="mt-6 p-4 rounded-xl bg-surface-bg border border-surface-border flex items-center justify-between">
          <div>
            <span className="text-xs text-ink-muted">Runway Forecast</span>
            <div className="text-2xl font-bold font-mono text-status-danger">18 Months</div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-status-danger/10 border border-status-danger/40 text-status-danger text-xs font-mono font-semibold">
            Depletes M18
          </span>
        </div>
      </SpotlightCard>

      {/* Card 3: 1-col - Break-Even Analysis */}
      <SpotlightCard className="flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-xl bg-accent-lime/10 border border-accent-lime/40 flex items-center justify-center text-accent-lime">
            <TrendingUp className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-accent-lime font-bold">
            Profitability Milestone
          </span>
          <h3 className="text-xl font-bold text-ink-primary tracking-tight">
            Break-Even Timing
          </h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Calculates compounding revenue growth against fixed and tiered headcount spend to show the month net cash turns positive.
          </p>
        </div>

        <div className="mt-6 p-4 rounded-xl bg-surface-bg border border-surface-border flex items-center justify-between">
          <div>
            <span className="text-xs text-ink-muted">Target Break-Even</span>
            <div className="text-2xl font-bold font-mono text-accent-lime">Month 14</div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-accent-lime/10 border border-accent-lime/40 text-accent-lime text-xs font-mono font-semibold">
            Profitable
          </span>
        </div>
      </SpotlightCard>

      {/* Card 4: 2-col - Generative AI Intelligence Layer */}
      <SpotlightCard className="md:col-span-2 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-xl bg-accent-lime/10 border border-violet-800/60 flex items-center justify-center text-accent-lime">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-accent-lime font-bold">
              AI Intelligence Layer
            </span>
            <h3 className="text-xl font-bold text-ink-primary tracking-tight mt-1">
              Market Research, Competitors & Pitch Outlines
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed mt-2 max-w-xl">
              Burnly combines Gemini AI with your financial simulation numbers. Generate TAM/SAM/SOM sizing, 2-axis competitor positioning maps, and 8-slide investor pitch decks grounded in verified metrics.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-surface-border text-xs">
          <div className="p-2.5 rounded-lg bg-surface-bg border border-surface-border">
            <span className="text-accent-lime font-bold block">Market TAM</span>
            <span className="text-ink-muted text-[11px]">Sized with citations</span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface-bg border border-surface-border">
            <span className="text-accent-lime font-bold block">Competitors</span>
            <span className="text-ink-muted text-[11px]">Gaps you can own</span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface-bg border border-surface-border">
            <span className="text-accent-lime font-bold block">Roadmap</span>
            <span className="text-ink-muted text-[11px]">Runway milestones</span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface-bg border border-surface-border">
            <span className="text-accent-lime font-bold block">Pitch Outline</span>
            <span className="text-ink-muted text-[11px]">8 slides auto-filled</span>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};
