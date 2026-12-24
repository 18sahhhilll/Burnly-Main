import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import {
  TrendingUp,
  Sliders,
  Target,
  Layers,
  PieChart,
} from 'lucide-react';
import {
  generateScenarioVariants,
  calculateFundingNeeds,
  calculateSensitivityAnalysis,
  calculateRevenueModelMetrics,
} from '../lib/projections.js';
import { THEME } from '../lib/theme.js';

export const ProjectionsView = ({ scenarioData = {} }) => {
  const [targetBufferMonths, setTargetBufferMonths] = useState(6);

  const variants = generateScenarioVariants(scenarioData);
  const fundingNeeds = calculateFundingNeeds(scenarioData, targetBufferMonths);
  const sensitivity = calculateSensitivityAnalysis(scenarioData);
  const revenueMetrics = calculateRevenueModelMetrics(scenarioData.revenueModelDetails || {});

  const baseProjections = variants.base.simulation.monthlyProjections || [];
  const consProjections = variants.conservative.simulation.monthlyProjections || [];
  const aggrProjections = variants.aggressive.simulation.monthlyProjections || [];

  const combinedChartData = baseProjections.map((p, index) => ({
    month: p.month,
    Base: p.endingCash,
    Conservative: consProjections[index]?.endingCash ?? 0,
    Aggressive: aggrProjections[index]?.endingCash ?? 0,
  }));

  const formatCurrency = (val) => {
    if (Math.abs(val) >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
    if (Math.abs(val) >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    if (Math.abs(val) >= 1000) return `₹${(val / 1000).toFixed(0)}k`;
    return `₹${val}`;
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border pb-3">
        <div>
          <h2 className="text-base font-semibold text-ink-primary flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent-lime" />
            Financial Projections &amp; Sensitivity Analysis
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Compare scenario variants (Base / Conservative / Aggressive), evaluate capital raise needs, and pinpoint key runway sensitivity drivers.
          </p>
        </div>
      </div>

      {/* 1. Scenario Variants Chart */}
      <div className="bg-surface-panel border border-surface-border rounded-xl p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-border pb-3">
          <h3 className="text-sm font-semibold text-ink-primary flex items-center gap-2">
            <Layers className="w-4 h-4 text-accent-lime" />
            Scenario Variants Cash Horizon
          </h3>
          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-chart-lime" /> Base
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-status-warning" /> Conservative
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-chart-green" /> Aggressive
            </span>
          </div>
        </div>

        <div className="h-72 w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={combinedChartData} margin={{ top: 10, right: 10, left: 4, bottom: 0 }}>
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
              <Tooltip
                contentStyle={{
                  backgroundColor: THEME.surface.panel,
                  borderColor: THEME.surface.border,
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: THEME.ink.primary,
                }}
                formatter={(val) => [`₹${Number(val).toLocaleString()}`, 'Ending Cash']}
              />
              <ReferenceLine
                y={0}
                stroke={THEME.status.danger}
                strokeDasharray="3 3"
                label={{ value: 'Zero Cash', fill: THEME.status.danger, fontSize: 10 }}
              />
              <Line type="monotone" dataKey="Base" stroke={THEME.chart.lime} strokeWidth={2} dot={false} />
              <Line
                type="monotone"
                dataKey="Conservative"
                stroke={THEME.status.warning}
                strokeWidth={1.75}
                strokeDasharray="4 4"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="Aggressive"
                stroke={THEME.chart.green}
                strokeWidth={1.75}
                strokeDasharray="2 2"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Funding Needs + Unit Economics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Funding Needs Card */}
        <div className="lg:col-span-6 bg-surface-panel border border-surface-border rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-surface-border pb-3 gap-2">
            <h3 className="text-sm font-semibold text-ink-primary flex items-center gap-2">
              <Target className="w-4 h-4 text-accent-lime" />
              Capital Funding Needs
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-ink-muted">
              <span>Target Buffer:</span>
              <select
                value={targetBufferMonths}
                onChange={(e) => setTargetBufferMonths(Number(e.target.value))}
                className="bg-surface-raised border border-surface-border text-xs text-ink-primary rounded-lg px-2 py-1 font-mono focus:outline-none focus:border-accent-lime"
              >
                <option value={3}>3 Months</option>
                <option value={6}>6 Months</option>
                <option value={9}>9 Months</option>
                <option value={12}>12 Months</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {fundingNeeds.needsFunding ? (
              <div className="bg-accent-lime/10 border border-accent-lime/35 p-4 rounded-xl space-y-2">
                <div className="text-xs uppercase font-semibold tracking-wider text-accent-lime">
                  Recommended Raise Target
                </div>
                <div className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono">
                  ₹{fundingNeeds.recommendedRaise.toLocaleString()}
                </div>
                <p className="text-xs leading-relaxed text-ink-muted pt-1">
                  To reach break-even with a <strong className="text-ink-primary">{targetBufferMonths}-month expense cushion</strong>, you must close a funding round of approximately <strong className="text-ink-primary">₹{fundingNeeds.recommendedRaise.toLocaleString()}</strong> by <strong className="text-ink-primary">Month {fundingNeeds.targetCloseMonth}</strong>.
                </p>
              </div>
            ) : (
              <div className="bg-surface-raised border border-surface-border p-4 rounded-xl space-y-2">
                <div className="text-xs uppercase font-semibold tracking-wider text-accent-lime">
                  Fully Self-Sustaining
                </div>
                <div className="text-lg font-semibold text-ink-primary">
                  No Immediate Capital Raise Needed
                </div>
                <p className="text-xs leading-relaxed text-ink-muted pt-1">
                  Current cash reserves cover projected operations through break-even with over {targetBufferMonths} months of buffer.
                </p>
              </div>
            )}
          </div>

          <div className="text-[11px] text-ink-muted border-t border-surface-border pt-2 flex flex-wrap justify-between gap-2">
            <span>Minimum Cash Horizon Point: Month {fundingNeeds.minCashMonth}</span>
            <span>Target Buffer: {targetBufferMonths} mos expenses</span>
          </div>
        </div>

        {/* Unit Economics Card */}
        <div className="lg:col-span-6 bg-surface-panel border border-surface-border rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-surface-border pb-3">
            <h3 className="text-sm font-semibold text-ink-primary flex items-center gap-2">
              <PieChart className="w-4 h-4 text-chart-green" />
              Unit Economics &amp; Revenue Metrics
            </h3>
            <span className="text-xs text-ink-muted font-mono uppercase">
              {revenueMetrics.type}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-surface-raised p-3 rounded-xl border border-surface-border">
              <span className="text-ink-muted text-[11px] block mb-1">Monthly Gross Profit</span>
              <span className="text-lg font-semibold text-ink-primary font-mono">
                ₹{revenueMetrics.monthlyGrossProfit.toLocaleString()}
              </span>
            </div>

            <div className="bg-surface-raised p-3 rounded-xl border border-surface-border">
              <span className="text-ink-muted text-[11px] block mb-1">Estimated LTV</span>
              <span className="text-lg font-semibold text-accent-lime font-mono">
                ₹{revenueMetrics.ltv.toLocaleString()}
              </span>
            </div>

            <div className="bg-surface-raised p-3 rounded-xl border border-surface-border">
              <span className="text-ink-muted text-[11px] block mb-1">LTV to CAC Ratio</span>
              <span className="text-lg font-semibold text-chart-pale font-mono">
                {revenueMetrics.ltvToCacRatio}x
              </span>
            </div>

            <div className="bg-surface-raised p-3 rounded-xl border border-surface-border">
              <span className="text-ink-muted text-[11px] block mb-1">MRR Lost to Churn</span>
              <span className="text-lg font-semibold text-status-danger font-mono">
                ₹{revenueMetrics.mrrLostToChurn.toLocaleString()}/mo
              </span>
            </div>
          </div>

          <div className="text-[11px] text-ink-muted border-t border-surface-border pt-2">
            Unit metrics derived from profile revenue details configuration.
          </div>
        </div>
      </div>

      {/* 3. Sensitivity Analysis */}
      <div className="bg-surface-panel border border-surface-border rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-border pb-3">
          <div>
            <h3 className="text-sm font-semibold text-ink-primary flex items-center gap-2">
              <Sliders className="w-4 h-4 text-status-warning" />
              Sensitivity Analysis: Key Runway Drivers
            </h3>
            <p className="text-xs text-ink-muted mt-0.5">
              Ranked impact on runway length when individual financial variables shift by ±20%.
            </p>
          </div>
          <span className="text-xs text-status-warning font-mono bg-status-warning/10 px-2.5 py-1 rounded-full border border-status-warning/35">
            ±20% Shift Tested
          </span>
        </div>

        <div className="space-y-3">
          {sensitivity.sensitivities.map((item, idx) => {
            const impactPct = Math.min(100, Math.max(15, (item.maxImpactMonths / 12) * 100));
            return (
              <div key={item.key} className="bg-surface-raised border border-surface-border rounded-xl p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="font-semibold text-ink-primary flex items-center gap-2">
                    <span className="text-ink-muted font-mono">#{idx + 1}</span>
                    {item.name}
                  </span>
                  <span className="font-mono text-status-warning font-semibold">
                    ±{item.maxImpactMonths} mos impact
                  </span>
                </div>

                <div className="w-full bg-surface-panel h-2 rounded-full overflow-hidden border border-surface-border">
                  <div
                    className="bg-status-warning h-full rounded-full transition-all"
                    style={{ width: `${impactPct}%` }}
                  />
                </div>

                <div className="flex flex-wrap justify-between text-[11px] text-ink-muted font-mono pt-1 gap-2">
                  <span>-20% shift: {item.minus20Runway} mos</span>
                  <span>Base: {item.baseRunway} mos</span>
                  <span>+20% shift: {item.plus20Runway} mos</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
