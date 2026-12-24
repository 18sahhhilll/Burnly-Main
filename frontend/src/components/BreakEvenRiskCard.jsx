import React from 'react';
import { Calendar, ShieldAlert } from 'lucide-react';

export const BreakEvenRiskCard = ({ simulationResult }) => {
  const {
    breakEvenMonth = null,
    riskScore = 0,
    riskLevel = 'Low',
  } = simulationResult || {};

  const getRiskStyle = (level) => {
    switch (level) {
      case 'High':
        return {
          badge: 'bg-status-danger/15 text-status-danger border-status-danger/40',
          bar: 'bg-status-danger',
          label: 'High Risk',
        };
      case 'Medium':
        return {
          badge: 'bg-status-warning/15 text-status-warning border-status-warning/40',
          bar: 'bg-status-warning',
          label: 'Medium Risk',
        };
      case 'Low':
      default:
        return {
          badge: 'bg-accent-lime/15 text-accent-lime border-accent-lime/40',
          bar: 'bg-accent-lime',
          label: 'Low Risk',
        };
    }
  };

  const risk = getRiskStyle(riskLevel);

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Break-Even Card */}
      <div className="bg-surface-panel border border-surface-border rounded-xl p-4 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between text-ink-muted mb-2">
          <span className="text-xs uppercase tracking-wider font-medium">Break-Even Point</span>
          <Calendar className="w-4 h-4 text-accent-lime" />
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono tracking-tight">
            {breakEvenMonth ? `Month ${breakEvenMonth}` : 'Not reached'}
          </div>
          <p className="text-xs text-ink-muted mt-1.5">
            {breakEvenMonth
              ? `Net cash flow turns positive in month ${breakEvenMonth}`
              : 'Revenue does not cover expenses within 36 months'}
          </p>
        </div>
      </div>

      {/* Risk Rating Card */}
      <div className="bg-surface-panel border border-surface-border rounded-xl p-4 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between text-ink-muted mb-2">
          <span className="text-xs uppercase tracking-wider font-medium">Risk Rating</span>
          <ShieldAlert className="w-4 h-4 text-ink-muted" />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-2xl sm:text-3xl font-semibold text-ink-primary font-mono tracking-tight">
              {riskScore}
              <span className="text-sm font-normal text-ink-muted">/100</span>
            </span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${risk.badge}`}>
              {risk.label}
            </span>
          </div>

          <div className="w-full h-1.5 bg-surface-raised rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${risk.bar}`}
              style={{ width: `${Math.min(100, Math.max(4, Number(riskScore) || 0))}%` }}
            />
          </div>

          <p className="text-xs text-ink-muted">
            Composite score from runway &amp; burn ratio
          </p>
        </div>
      </div>
    </div>
  );
};
