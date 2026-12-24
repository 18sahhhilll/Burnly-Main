import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { IndianRupee, TrendingUp } from 'lucide-react';
import { fadeIn } from '../lib/animations.js';
import { THEME } from '../lib/theme.js';

export const ChartsView = ({ monthlyProjections = [] }) => {
  const [chartType, setChartType] = useState('cash'); // 'cash' | 'revenue-expenses'

  const formatCurrency = (value) => {
    if (Math.abs(value) >= 1000000) {
      return `₹${(value / 1000000).toFixed(1)}M`;
    }
    if (Math.abs(value) >= 1000) {
      return `₹${(value / 1000).toFixed(0)}k`;
    }
    return `₹${value}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface-panel border border-surface-border rounded-xl p-3 text-xs font-mono space-y-1">
          <div className="font-sans font-semibold text-ink-primary pb-1 border-b border-surface-border">
            Month {label}
          </div>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-ink-muted">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.name}:
              </span>
              <span className="font-semibold text-ink-primary">
                ₹{Number(entry.value).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-4 space-y-4 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border pb-3">
        <h3 className="text-sm font-semibold text-ink-primary flex items-center gap-2">
          {chartType === 'cash' ? (
            <>
              <IndianRupee className="w-4 h-4 text-accent-lime" />
              Cash Balance Horizon (36 Months)
            </>
          ) : (
            <>
              <TrendingUp className="w-4 h-4 text-chart-green" />
              Revenue vs. Expenses Comparison
            </>
          )}
        </h3>

        {/* Segmented control */}
        <div className="flex items-center gap-1 bg-surface-raised p-1 rounded-lg border border-surface-border self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setChartType('cash')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              chartType === 'cash'
                ? 'bg-accent-lime text-accent-ink font-semibold'
                : 'text-ink-muted hover:text-ink-primary'
            }`}
          >
            Cash Balance
          </button>
          <button
            type="button"
            onClick={() => setChartType('revenue-expenses')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              chartType === 'revenue-expenses'
                ? 'bg-accent-lime text-accent-ink font-semibold'
                : 'text-ink-muted hover:text-ink-primary'
            }`}
          >
            Rev vs Expenses
          </button>
        </div>
      </div>

      <div className="h-72 w-full pt-1 flex-1 min-h-[260px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={chartType}
            variants={fadeIn}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full h-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'cash' ? (
                <AreaChart data={monthlyProjections} margin={{ top: 10, right: 10, left: 4, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cashGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={THEME.chart.lime} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={THEME.chart.deep} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={THEME.surface.border} vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke={THEME.ink.muted}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(m) => `M${m}`}
                  />
                  <YAxis
                    stroke={THEME.ink.muted}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={formatCurrency}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine
                    y={0}
                    stroke={THEME.status.danger}
                    strokeDasharray="3 3"
                    label={{ value: 'Zero Cash', fill: THEME.status.danger, fontSize: 10 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="endingCash"
                    name="Ending Cash"
                    stroke={THEME.chart.lime}
                    strokeWidth={1.75}
                    fillOpacity={1}
                    fill="url(#cashGradient)"
                    isAnimationActive={true}
                    animationDuration={400}
                  />
                </AreaChart>
              ) : (
                <BarChart data={monthlyProjections} margin={{ top: 10, right: 10, left: 4, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={THEME.surface.border} vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke={THEME.ink.muted}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(m) => `M${m}`}
                  />
                  <YAxis
                    stroke={THEME.ink.muted}
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={formatCurrency}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px', color: THEME.ink.muted }} />
                  <Bar
                    dataKey="revenue"
                    name="Monthly Revenue"
                    fill={THEME.chart.lime}
                    radius={[3, 3, 0, 0]}
                    isAnimationActive={true}
                    animationDuration={400}
                  />
                  <Bar
                    dataKey="expenses"
                    name="Monthly Expenses"
                    fill={THEME.chart.deep}
                    radius={[3, 3, 0, 0]}
                    isAnimationActive={true}
                    animationDuration={400}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
