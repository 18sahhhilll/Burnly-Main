import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Compass,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  ArrowRight,
  Loader2,
  RefreshCw,
  Scale,
  ListChecks,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useVenture } from '../context/VentureContext.jsx';

const CONDITION_STYLES = {
  urgent: {
    label: 'Urgent (< 6 mo)',
    badge: 'bg-status-danger/15 text-status-danger border-status-danger/40',
    icon: AlertTriangle,
  },
  caution: {
    label: 'Caution (6–11 mo)',
    badge: 'bg-status-warning/15 text-status-warning border-status-warning/40',
    icon: ShieldAlert,
  },
  healthy: {
    label: 'Healthy (12+ mo)',
    badge: 'bg-accent-lime/15 text-accent-lime border-accent-lime/40',
    icon: CheckCircle2,
  },
};

export const AdvisorPanel = ({ scenarioData }) => {
  const { token } = useAuth();
  const { activeVenture } = useVenture();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [isStale, setIsStale] = useState(false);
  const lastInputsRef = useRef('');

  const serializedInputs = JSON.stringify(scenarioData || {});

  useEffect(() => {
    if (result && lastInputsRef.current && lastInputsRef.current !== serializedInputs) {
      setIsStale(true);
    }
  }, [serializedInputs, result]);

  const handleAnalyze = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          inputs: scenarioData || {},
          ventureId: activeVenture?._id,
          venture: {
            industry: activeVenture?.industry,
            stage: activeVenture?.stage,
          },
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || 'Failed to evaluate strategic options');
      }

      const data = await res.json();
      setResult(data);
      lastInputsRef.current = serializedInputs;
      setIsStale(false);
    } catch (err) {
      setError(err.message || 'Unable to reach advisor service');
    } finally {
      setLoading(false);
    }
  };

  const cond = result ? CONDITION_STYLES[result.condition] || CONDITION_STYLES.caution : null;
  const CondIcon = cond?.icon;

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-4 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-border pb-3">
        <div>
          <h3 className="text-sm font-semibold text-ink-primary flex items-center gap-2">
            <Compass className="w-4 h-4 text-accent-lime" />
            Strategic Runway Advisor
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            Deterministic simulation ranks options; Gemini explains trade-offs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {cond && (
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${cond.badge}`}>
              <CondIcon className="w-3.5 h-3.5" />
              {cond.label}
            </span>
          )}
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-lime hover:opacity-90 disabled:opacity-60 text-accent-ink text-xs font-semibold cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Analyzing...
              </>
            ) : result ? (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                {isStale ? 'Refresh' : 'Re-evaluate'}
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                {token ? 'Evaluate Best Option' : 'Sign In for AI Advice'}
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-status-danger/10 border border-status-danger/40 text-xs text-status-danger flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {isStale && result && (
        <div className="px-3 py-2 rounded-xl bg-status-warning/10 border border-status-warning/40 text-xs text-status-warning flex items-center justify-between gap-2">
          <span>Inputs changed since this analysis.</span>
          <button
            type="button"
            onClick={handleAnalyze}
            className="font-semibold underline cursor-pointer"
          >
            Update now
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-3.5 rounded-xl bg-surface-raised border border-surface-border text-xs text-ink-muted flex items-center justify-between gap-3"
          >
            <span>
              Compare keeping your current plan against trimming marketing, freezing planned hiring, or reducing operating costs.
            </span>
            {!token && <ArrowRight className="w-4 h-4 text-ink-muted shrink-0" />}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            {/* Recommended Option Card */}
            <div className="p-3.5 rounded-xl bg-surface-raised border border-accent-lime/40 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-accent-lime text-accent-ink text-[10px] font-semibold uppercase tracking-wider">
                    Top Option
                  </span>
                  <span className="text-[11px] text-ink-muted">
                    {result.advice?.source === 'gemini' ? 'Explained by Gemini' : 'Rule-based summary'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-accent-lime font-semibold">
                    {result.best.runwayMonths ?? 36} mo runway
                  </span>
                  <span className="text-ink-muted">
                    BE: {result.best.breakEvenMonth ? `Mo ${result.best.breakEvenMonth}` : '> 36 mo'}
                  </span>
                </div>
              </div>

              <h4 className="text-sm font-semibold text-ink-primary">{result.best.label}</h4>

              <div className="space-y-2 text-xs text-ink-muted leading-relaxed">
                <p className="text-ink-primary">{result.advice?.why}</p>
                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-surface-panel border border-surface-border">
                  <Scale className="w-3.5 h-3.5 text-status-warning shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-status-warning">Trade-off: </span>
                    <span className="text-ink-muted">{result.advice?.tradeoff}</span>
                  </div>
                </div>
              </div>

              {Array.isArray(result.advice?.nextSteps) && result.advice.nextSteps.length > 0 && (
                <div className="pt-1 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1.5">
                    <ListChecks className="w-3.5 h-3.5 text-accent-lime" />
                    Next Steps
                  </p>
                  <ul className="space-y-1 text-xs text-ink-muted">
                    {result.advice.nextSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-accent-lime font-mono text-[11px] mt-0.5">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Ranked Options Table */}
            <div className="overflow-x-auto rounded-xl border border-surface-border">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-surface-raised border-b border-surface-border text-ink-muted uppercase tracking-wider text-[10px]">
                    <th className="px-3 py-2 text-left">Option</th>
                    <th className="px-3 py-2 text-right">Runway</th>
                    <th className="px-3 py-2 text-right">Break-Even</th>
                    <th className="px-3 py-2 text-right">Burn</th>
                  </tr>
                </thead>
                <tbody>
                  {result.results.map((opt, idx) => (
                    <tr
                      key={opt.id}
                      className={`border-b border-surface-border last:border-b-0 ${
                        idx === 0 ? 'bg-accent-lime/5 text-ink-primary font-medium' : 'text-ink-muted'
                      }`}
                    >
                      <td className="px-3 py-2 flex items-center gap-2">
                        <span className="text-[10px] font-mono text-ink-muted">#{idx + 1}</span>
                        <span>{opt.label}</span>
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-accent-lime">
                        {opt.runwayMonths ?? 36} mo
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-ink-primary">
                        {opt.breakEvenMonth ? `Mo ${opt.breakEvenMonth}` : 'None'}
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-status-danger">
                        ₹{Math.round(opt.initialBurn || 0).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
