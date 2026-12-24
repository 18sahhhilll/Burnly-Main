import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { useScenario } from '../context/ScenarioContext.jsx';
import { useVenture } from '../context/VentureContext.jsx';
import { MetricsOverview } from '../components/MetricsOverview.jsx';
import { ChartsView } from '../components/ChartsView.jsx';
import { BreakEvenRiskCard } from '../components/BreakEvenRiskCard.jsx';
import { RiskSuggestionsPanel } from '../components/RiskSuggestionsPanel.jsx';
import { AdvisorPanel } from '../components/AdvisorPanel.jsx';
import { DashboardSkeleton } from '../components/common/SkeletonLoader.jsx';

export const DashboardPage = () => {
  const { simulationResult, effectiveScenarioData, activeScenario } = useScenario();
  const { activeVenture } = useVenture();

  if (!simulationResult) {
    return <DashboardSkeleton />;
  }

  const { monthlyProjections = [] } = simulationResult || {};
  const recentMonths = monthlyProjections.slice(0, 6);

  return (
    <div className="space-y-4">
      {/* Context strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-ink-muted">
          Financial overview for{' '}
          <span className="text-ink-primary font-medium">{activeVenture?.name || 'your venture'}</span>
          {activeScenario && (
            <> · Scenario: <span className="text-ink-primary">{activeScenario.title}</span></>
          )}
        </p>
        {activeVenture?.isSample && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-status-warning/10 border border-status-warning/40 rounded-full text-xs text-status-warning">
            <AlertCircle className="w-3.5 h-3.5" />
            Sample Data
          </div>
        )}
      </div>

      {/* 1. Row of 4 metric cards: Cash, Revenue, Net Burn, Runway */}
      <MetricsOverview simulationResult={simulationResult} />

      {/* 2. Large runway chart + narrower column for Break-Even & Risk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-8">
          <ChartsView monthlyProjections={monthlyProjections} />
        </div>
        <div className="lg:col-span-4">
          <BreakEvenRiskCard simulationResult={simulationResult} />
        </div>
      </div>

      {/* 3. First 6 months projections + Real right-column content (AI Advice & Risk Alerts) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 space-y-4">
          {recentMonths.length > 0 && (
            <div className="bg-surface-panel border border-surface-border rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-surface-border flex items-center justify-between">
                <h3 className="text-sm font-semibold text-ink-primary">First 6 Months Projections</h3>
                <Link
                  to="/projections"
                  className="text-xs text-accent-lime hover:opacity-80 flex items-center gap-1 font-medium"
                >
                  View all 36 months <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-surface-border text-ink-muted font-medium uppercase tracking-wider bg-surface-raised">
                      <th className="px-4 py-2.5 text-left">Month</th>
                      <th className="px-4 py-2.5 text-right">Revenue</th>
                      <th className="px-4 py-2.5 text-right">Expenses</th>
                      <th className="px-4 py-2.5 text-right">Net Burn</th>
                      <th className="px-4 py-2.5 text-right">Cash Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentMonths.map((m, i) => (
                      <tr
                        key={m.month}
                        className={`border-b border-surface-border hover:bg-surface-raised/60 transition-colors ${
                          i === recentMonths.length - 1 ? 'border-b-0' : ''
                        }`}
                      >
                        <td className="px-4 py-2.5 text-ink-muted font-medium">Month {m.month}</td>
                        <td className="px-4 py-2.5 text-right text-chart-green font-mono">
                          ₹{m.revenue.toLocaleString()}
                        </td>
                        <td className="px-4 py-2.5 text-right text-status-danger font-mono">
                          ₹{m.expenses.toLocaleString()}
                        </td>
                        <td
                          className={`px-4 py-2.5 text-right font-mono font-semibold ${
                            m.netBurn > 0 ? 'text-status-danger' : 'text-accent-lime'
                          }`}
                        >
                          {m.netBurn > 0 ? '-' : '+'}₹{Math.abs(m.netBurn).toLocaleString()}
                        </td>
                        <td
                          className={`px-4 py-2.5 text-right font-mono font-semibold ${
                            m.endingCash > 0 ? 'text-ink-primary' : 'text-status-danger'
                          }`}
                        >
                          ₹{m.endingCash.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <AdvisorPanel scenarioData={effectiveScenarioData} />
          <RiskSuggestionsPanel
            scenarioData={effectiveScenarioData}
            simulationResult={simulationResult}
          />
        </div>
      </div>
    </div>
  );
};
