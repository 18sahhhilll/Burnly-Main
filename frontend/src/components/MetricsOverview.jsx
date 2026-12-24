import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { staggerContainer, staggerItem } from '../lib/animations.js';

export const MetricsOverview = ({ simulationResult }) => {
  const {
    runwayMonths = 36,
    initialBurn = 0,
    startingCash = 0,
    monthlyProjections = [],
  } = simulationResult || {};

  const currentRevenue = monthlyProjections[0]?.revenue ?? 0;

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {/* 1. Cash */}
      <motion.div
        variants={staggerItem}
        className="bg-surface-panel border border-surface-border rounded-xl p-4 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-ink-muted mb-2">
          <span className="text-xs uppercase tracking-wider font-medium">Cash</span>
          <Wallet className="w-4 h-4 text-accent-lime" />
        </div>
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono tracking-tight">
              ₹{Number(startingCash || 0).toLocaleString()}
            </span>
          </div>
          <p className="text-xs text-ink-muted mt-1">Starting cash balance</p>
        </div>
      </motion.div>

      {/* 2. Revenue */}
      <motion.div
        variants={staggerItem}
        className="bg-surface-panel border border-surface-border rounded-xl p-4 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-ink-muted mb-2">
          <span className="text-xs uppercase tracking-wider font-medium">Revenue</span>
          <TrendingUp className="w-4 h-4 text-chart-green" />
        </div>
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono tracking-tight">
              ₹{Number(currentRevenue).toLocaleString()}
            </span>
            <span className="text-xs text-ink-muted">/mo</span>
          </div>
          <p className="text-xs text-ink-muted mt-1">Month 1 recurring revenue</p>
        </div>
      </motion.div>

      {/* 3. Net Burn */}
      <motion.div
        variants={staggerItem}
        className="bg-surface-panel border border-surface-border rounded-xl p-4 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-ink-muted mb-2">
          <span className="text-xs uppercase tracking-wider font-medium">Net Burn</span>
          <TrendingDown className={`w-4 h-4 ${initialBurn > 0 ? 'text-status-danger' : 'text-accent-lime'}`} />
        </div>
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono tracking-tight">
              {initialBurn > 0 ? '' : '+'}₹{Math.abs(initialBurn).toLocaleString()}
            </span>
            <span className="text-xs text-ink-muted">/mo</span>
          </div>
          <p className="text-xs text-ink-muted mt-1">
            {initialBurn > 0 ? 'Starting monthly net outflow' : 'Starting monthly net surplus'}
          </p>
        </div>
      </motion.div>

      {/* 4. Cash Runway */}
      <motion.div
        variants={staggerItem}
        className="bg-surface-panel border border-surface-border rounded-xl p-4 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-ink-muted mb-2">
          <span className="text-xs uppercase tracking-wider font-medium">Cash Runway</span>
          <Clock className="w-4 h-4 text-accent-lime" />
        </div>
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono tracking-tight">
              {runwayMonths >= 36 ? '36+' : runwayMonths}
            </span>
            <span className="text-xs text-ink-muted">months</span>
          </div>
          <p className="text-xs text-ink-muted mt-1">
            {runwayMonths >= 36 ? 'Survives full 36-month horizon' : `Depletes at month ${runwayMonths}`}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
